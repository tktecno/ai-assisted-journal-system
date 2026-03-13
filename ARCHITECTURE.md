# System Architecture

## Overview

The AI Assisted Journal System consists of three main layers:

1. Frontend (React)
2. Backend API (Node.js + Express)
3. Database and AI services

Architecture flow:

User → Frontend → REST API → Database + LLM → Response

---

## 1. Scaling to 100k Users

To support 100k users, the system architecture can be scaled using the following strategies.

### Horizontal Scaling

Deploy multiple backend instances behind a load balancer.

Example:

```
Client
  ↓
Load Balancer
  ↓
Backend Instances (Node.js)
  ↓
PostgreSQL Database
```

### Database Scaling

Replace SQLite with PostgreSQL and use connection pooling.

### Background Processing

LLM analysis can be moved to a job queue using systems like:

* Redis
* BullMQ
* RabbitMQ

This allows asynchronous processing of journal analysis.

---

## 2. Reducing LLM Cost

Several strategies can reduce LLM API costs.

### Cache Analysis Results

If the same journal text appears again, reuse the stored analysis.

### Analyze Only Once

Each journal entry is analyzed once and stored in the database.

### Use Smaller Models

Smaller models such as Llama 3.1 8B reduce cost while maintaining good performance.

### Batch Processing

Multiple journal entries can be analyzed in batches.

---

## 3. Caching Repeated Analysis

Repeated analysis requests can be cached using Redis.

Example workflow:

```
Text → Hash → Redis Cache
```

If the hash exists in cache, return stored analysis instead of calling the LLM.

This significantly reduces API calls and improves performance.

---

## 4. Protecting Sensitive Journal Data

Journal entries may contain personal emotional information.

Security measures include:

### Encryption

Encrypt journal entries at rest in the database.

### HTTPS

All communication between client and server should use HTTPS.

### Access Control

Users should only access their own journal entries through authentication and authorization.

### Data Minimization

Only send necessary text data to the LLM.

Sensitive user metadata should not be shared with external APIs.

---

## Architecture Diagram

```
React Frontend
      ↓
REST API (Node.js + Express)
      ↓
Database (SQLite / PostgreSQL)
      ↓
LLM Service (Groq API)
```
