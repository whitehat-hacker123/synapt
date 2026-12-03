---
title: "Building agents that are safe to run again"
date: "2026-10-30"
summary: "Networks fail eventually. Here is how to keep a retry from becoming a double payment."
author: "Platform Team"
---

Rerunning a failed task seems obvious, but repeating steps that already finished causes problems.

## Record every step

Save the result when each step ends. On a rerun, skip the saved steps.

## The same key for the same request

When calling an external service, send an `idempotency key` built from the task and step. If the service supports it, requests with the same key are processed only once.

## Leave the reason it stopped

Write it in a sentence a person can read, so the next person can respond right away.
