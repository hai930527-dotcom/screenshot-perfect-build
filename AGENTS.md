# Architecture
- Use TanStack Start file routes for each learning section and shared layout in the root; this makes sections directly linkable.
- Keep educational content in typed modules under src/data and interactive lessons under src/components/respilab; this separates scientific content from presentation.
- RespiLab is client-interactive and requires no external backend; learning state is session-local.
