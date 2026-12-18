package main

import (
	"fmt"
	"log"
	"net/http"
	"runlens/backend/internal/config"
)

func main() {
	cfg, err := config.Load()
	if err != nil {
		log.Fatal(err)
	}

	// You can use print statements as follows for debugging.
	fmt.Println("RunLens backend entry point")

	router := http.NewServeMux()
	// router.Handle()
	address := fmt.Sprintf(":%d", cfg.Port)
	fmt.Println("Starting HTTP server on:", address)
	log.Fatal(http.ListenAndServe(address, router))
}
