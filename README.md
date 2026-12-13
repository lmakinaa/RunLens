*This project has been created as part of the 42 curriculum by lmakinaa.*

# RunLens

**Run code. See what happened.**

RunLens is a local-first WebAssembly playground designed to make code execution
understandable, not just possible. A developer submits a snippet, receives its
output, and can follow the request through compilation, sandboxed execution,
and optional IPFS publishing.

The project brings together a web application and an observability stack. Each
execution is intended to produce useful operational signals, so latency,
failures, and bottlenecks can be investigated through correlated metrics,
traces, and logs instead of guesswork.

## What it is for

RunLens explores a practical question: **what does it take to run user-submitted
code safely and know how the system handled it?**

The playground is designed to let users:

- edit and run code in a browser;
- see execution output and actionable compilation or runtime errors;
- inspect a distributed trace spanning the request, compilation, execution,
  and IPFS upload;
- explore service health and execution trends in Grafana;
- publish a run artifact to IPFS and share it by its content identifier (CID).

## How it fits together

```text
Browser
  │
  ▼
RunLens API ──► compiler ──► WASI runtime
  │                              │
  │                         output + status
  │                              │
  ├──► IPFS artifact ◄───────────┘
  │
  └──► OpenTelemetry Collector
          ├── metrics ──► Mimir / Prometheus
          ├── traces  ──► Tempo
          └── logs    ──► Loki
                              │
                              ▼
                           Grafana
```

The exact telemetry backends may vary, but Grafana is the visualization
surface. OpenTelemetry provides the instrumentation and signal pipeline.

## Security model

Submitted code is untrusted. The intended execution boundary is a WASI runtime
with least-privilege capabilities: no network or filesystem access unless
explicitly required. Execution should also be bounded by memory, time, and
output limits. These controls belong at the runtime boundary; frontend
validation alone is not a sandbox.

IPFS content is addressed by its contents and may be publicly retrievable.
Never publish credentials, personal data, or code that must remain private.

## Local development

The target deployment is a local Kubernetes cluster inside a virtual machine;
cloud services are not required. The intended local endpoints are:

- Application: `http://lgtm.local`
- Grafana: `http://grafana.lgtm.local`
- IPFS gateway: `http://ipfs.lgtm.local`

The frontend is a small React/Vite playground shell. It currently provides the
editor UI only; execution is not connected to a backend yet.

```sh
cd frontend
npm install
npm run dev
```

The Vite development server prints the local URL after startup. Kubernetes
deployment and backend setup will be documented when those components are
implemented.

## Observability goals

The instrumentation is intended to make a single execution diagnosable from
start to finish:

- **Metrics:** successful, failed, and total executions, plus execution
  duration.
- **Traces:** an HTTP root span with compilation, execution, and IPFS upload
  spans; errors and a run identifier or content hash should be easy to find.
- **Logs:** correlated with traces so an operator can move from a slow or
  failed request to the relevant events.
- **Dashboards:** execution volume and failures at a glance, with duration
  trends and links from metrics to representative traces.

## Technology

- **WebAssembly / WASI** for constrained execution of submitted programs.
- **IPFS** for content-addressed, shareable run artifacts.
- **OpenTelemetry** for application instrumentation and signal export.
- **Grafana, Loki, Tempo, and Mimir/Prometheus** for visualization, logs,
  traces, and metrics.
- **Kubernetes** for running the application and supporting services locally.

## Resources

- [WebAssembly](https://webassembly.org/)
- [WASI documentation](https://wasi.dev/)
- [Wasmtime documentation](https://docs.wasmtime.dev/)
- [IPFS documentation](https://docs.ipfs.tech/)
- [OpenTelemetry documentation](https://opentelemetry.io/docs/)
- [Grafana documentation](https://grafana.com/docs/)
- [Kubernetes documentation](https://kubernetes.io/docs/)

## AI use

AI was used to help shape and draft this README from the project brief. The
project owner is responsible for reviewing the content and for all technical
decisions. No application code is included in this checkout.
