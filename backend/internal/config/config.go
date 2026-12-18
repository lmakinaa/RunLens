package config

import (
	"fmt"
	"os"
	"strconv"
	"strings"
)

const (
	defaultPort       = 8080
	defaultCORSOrigin = "http://localhost:5173"
)

type Config struct {
	Port                     int
	CORSAllowedOrigins       []string
	OTelExporterOTLPEndpoint string
}

func Load() (Config, error) {
	port := defaultPort
	if value := strings.TrimSpace(os.Getenv("PORT")); value != "" {
		parsedPort, err := strconv.Atoi(value)
		if err != nil || parsedPort < 1 || parsedPort > 65535 {
			return Config{}, fmt.Errorf("PORT must be an integer between 1 and 65535, got %q", value)
		}
		port = parsedPort
	}

	origins := []string{defaultCORSOrigin}
	if value, ok := os.LookupEnv("CORS_ALLOWED_ORIGINS"); ok {
		origins = nil
		for _, origin := range strings.Split(value, ",") {
			if origin = strings.TrimSpace(origin); origin != "" {
				origins = append(origins, origin)
			}
		}
	}

	return Config{
		Port:                     port,
		CORSAllowedOrigins:       origins,
		OTelExporterOTLPEndpoint: strings.TrimSpace(os.Getenv("OTEL_EXPORTER_OTLP_ENDPOINT")),
	}, nil
}
