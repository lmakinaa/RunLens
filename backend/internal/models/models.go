package models

type Run struct {
	ID     string `json:"runId"`
	Status string `json:"status"`
	Source string `json:"source,omitempty"`
	Output string `json:"output,omitempty"`
	Error  string `json:"error,omitempty"`
}
