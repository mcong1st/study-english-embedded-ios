package main

import (
	"context"
	"embed"
	"fmt"
	"io/fs"
	"mime"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"time"
)

//go:embed all:www
var embeddedFiles embed.FS

const (
	preferredAddr = "127.0.0.1:18426"
	pingPath      = "/__study_en_emb_ping"
	pingBody      = "study-en-emb-v29"
)

func init() {
	_ = mime.AddExtensionType(".js", "application/javascript; charset=utf-8")
	_ = mime.AddExtensionType(".css", "text/css; charset=utf-8")
	_ = mime.AddExtensionType(".svg", "image/svg+xml")
	_ = mime.AddExtensionType(".json", "application/json; charset=utf-8")
	_ = mime.AddExtensionType(".pdf", "application/pdf")
	_ = mime.AddExtensionType(".png", "image/png")
	_ = mime.AddExtensionType(".ico", "image/x-icon")
	_ = mime.AddExtensionType(".woff2", "font/woff2")
}

func isAlreadyRunning(addr string) bool {
	client := &http.Client{Timeout: 400 * time.Millisecond}
	resp, err := client.Get("http://" + addr + pingPath)
	if err != nil {
		return false
	}
	defer resp.Body.Close()
	buf := make([]byte, 64)
	n, _ := resp.Body.Read(buf)
	return strings.TrimSpace(string(buf[:n])) == pingBody
}

func findAppBrowser() (string, string) {
	pf86 := os.Getenv("ProgramFiles(x86)")
	pf := os.Getenv("ProgramFiles")
	localApp := os.Getenv("LOCALAPPDATA")

	candidates := []struct {
		kind string
		path string
	}{
		{"edge", filepath.Join(pf86, "Microsoft", "Edge", "Application", "msedge.exe")},
		{"edge", filepath.Join(pf, "Microsoft", "Edge", "Application", "msedge.exe")},
		{"edge", filepath.Join(localApp, "Microsoft", "Edge", "Application", "msedge.exe")},
		{"chrome", filepath.Join(pf, "Google", "Chrome", "Application", "chrome.exe")},
		{"chrome", filepath.Join(pf86, "Google", "Chrome", "Application", "chrome.exe")},
		{"chrome", filepath.Join(localApp, "Google", "Chrome", "Application", "chrome.exe")},
	}
	for _, c := range candidates {
		if c.path != "" {
			if _, err := os.Stat(c.path); err == nil {
				return c.kind, c.path
			}
		}
	}
	if p, err := exec.LookPath("msedge.exe"); err == nil {
		return "edge", p
	}
	if p, err := exec.LookPath("chrome.exe"); err == nil {
		return "chrome", p
	}
	return "", ""
}

func launchWindow(url string) (*exec.Cmd, bool) {
	kind, bin := findAppBrowser()
	if bin != "" {
		localApp := os.Getenv("LOCALAPPDATA")
		if localApp == "" {
			localApp = os.TempDir()
		}
		profileDir := filepath.Join(localApp, "StudyEnEmbDesktopProfile")
		_ = os.MkdirAll(profileDir, 0755)

		args := []string{
			"--app=" + url,
			"--user-data-dir=" + profileDir,
			"--window-size=1360,880",
			"--no-first-run",
			"--no-default-browser-check",
		}
		if kind == "edge" {
			args = append(args, "--disable-features=msEdgeSidebarV2")
		}
		cmd := exec.Command(bin, args...)
		if err := cmd.Start(); err == nil {
			return cmd, true
		}
	}

	// Fallback: open in user's default Windows browser
	cmd := exec.Command("rundll32", "url.dll,FileProtocolHandler", url)
	_ = cmd.Start()
	return nil, false
}

func buildHandler() http.Handler {
	subFS, err := fs.Sub(embeddedFiles, "www")
	if err != nil {
		panic(err)
	}
	fileServer := http.FileServer(http.FS(subFS))
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path == pingPath {
			w.Header().Set("Content-Type", "text/plain; charset=utf-8")
			_, _ = fmt.Fprint(w, pingBody)
			return
		}
		if r.URL.Path == "/" || strings.HasSuffix(r.URL.Path, ".html") || strings.HasSuffix(r.URL.Path, ".js") || strings.HasSuffix(r.URL.Path, ".css") {
			w.Header().Set("Cache-Control", "no-cache")
		}
		fileServer.ServeHTTP(w, r)
	})
}

func main() {
	// If already running on preferred port, just open/focus the app window and exit.
	if isAlreadyRunning(preferredAddr) {
		_, _ = launchWindow("http://" + preferredAddr + "/")
		return
	}

	ln, err := net.Listen("tcp", preferredAddr)
	if err != nil {
		ln, err = net.Listen("tcp", "127.0.0.1:0")
		if err != nil {
			os.Exit(1)
		}
	}

	srv := &http.Server{
		Handler:           buildHandler(),
		ReadHeaderTimeout: 10 * time.Second,
	}

	go func() {
		_ = srv.Serve(ln)
	}()

	url := "http://" + ln.Addr().String() + "/"
	cmd, waitForExit := launchWindow(url)

	if waitForExit && cmd != nil {
		// Wait until the user closes the standalone app window
		_ = cmd.Wait()
		ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
		defer cancel()
		_ = srv.Shutdown(ctx)
		return
	}

	// Fallback mode (default browser tab): stay alive while user studies
	select {}
}
