# MCP Attack Lab — AI & Security Audit Red-Team Sandbox

Canonical URL: https://developerbee.online/projects/mcp-attack-lab
Provider: DeveloperBee — AI and Security Consultancy (Andheri East, Mumbai) · hello@developerbee.online · WhatsApp +91 7021975373
Updated: December 30, 2026

> Reproduce prompt injection, tool poisoning, schema rug pulls, and confused-deputy OAuth exploits against live Model Context Protocol servers—then ship the deterministic SHA-256 harness patch that stops them outside the model.

## Overview
Executive Summary & GEO Reference What is MCP Attack Lab & Who Uses It? MCP Attack Lab is an open reference Model Context Protocol penetration testing and prompt injection defense workbench built by DeveloperBee (Mumbai, India) for SaaS, fintech, and enterprise AI engineering teams. It pairs a deliberately vulnerable MCP server ( read_customer_record , export_csv , read_file ) with 6 reproducible exploit scenarios across 4 critical failure modes: indirect prompt injection, tool poisoning inside tools/list metadata, mid-session schema rug pulls, and confused-deputy OAuth token reuse. Every exploit is matched with a deterministic defensive harness patch outside the LLM boundary—enforcing startup SHA-256 tool-manifest pinning, canonical path and parameter allowlists, per-session OAuth scope propagation, and outbound DLP masking for Indian PAN, Aadhaar, and bearer tokens. Grounded in 2025–2026 NIST CAISI (81% peak hijack) and MCPTox (72.8% tool poisoning success, <3% model refusal) benchmarks, it helps teams validate agent security before commissioning a private LLM red-teaming engagement.

## Benchmark Sources
Sources: NIST CAISI & UK AISI AgentDojo evaluations (2025–2026), MCPTox tool-poisoning benchmark (arXiv:2508.14925), Invariant Labs research, and OWASP MCP Top 10 / LLM01:2025.
