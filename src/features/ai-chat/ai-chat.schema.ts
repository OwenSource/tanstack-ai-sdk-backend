import { t } from "elysia";

// Text part
const TextUIPartSchema = t.Object({
  type: t.Literal('text'),
  text: t.String(),
  state: t.Optional(t.Union([
    t.Literal('streaming'),
    t.Literal('done')
  ])),
});

// Reasoning part
const ReasoningUIPartSchema = t.Object({
  type: t.Literal('reasoning'),
  text: t.String(),
  state: t.Optional(t.Union([
    t.Literal('streaming'),
    t.Literal('done')
  ])),
  providerMetadata: t.Optional(t.Record(t.String(), t.Any())),
});

// Step start part
const StepStartUIPartSchema = t.Object({
  type: t.Literal('step-start'),
});

// Step finish part
const StepFinishUIPartSchema = t.Object({
  type: t.Literal('step-finish'),
});

// File part
const FileUIPartSchema = t.Object({
  type: t.Literal('file'),
  mediaType: t.String(),
  filename: t.Optional(t.String()),
  url: t.String(),
});

// Source URL part
const SourceUrlUIPartSchema = t.Object({
  type: t.Literal('source-url'),
  sourceId: t.String(),
  url: t.String(),
  title: t.Optional(t.String()),
  providerMetadata: t.Optional(t.Record(t.String(), t.Any())),
});

// Source Document part
const SourceDocumentUIPartSchema = t.Object({
  type: t.Literal('source-document'),
  sourceId: t.String(),
  mediaType: t.String(),
  title: t.String(),
  filename: t.Optional(t.String()),
  providerMetadata: t.Optional(t.Record(t.String(), t.Any())),
});

// Tool part
const ToolUIPartSchema = t.Object({
  type: t.String(), 
  toolCallId: t.String(),
  state: t.Optional(t.Union([
    t.Literal('input-streaming'),
    t.Literal('input-available'),
    t.Literal('output-available'),
    t.Literal('output-error'),
  ])),
  input: t.Optional(t.Any()),
  output: t.Optional(t.Any()),
  errorText: t.Optional(t.String()),
  providerExecuted: t.Optional(t.Boolean()),
});

// Data part
const DataUIPartSchema = t.Object({
  type: t.String(),
  id: t.Optional(t.String()),
  data: t.Any(),
});

const UIMessagePartSchema = t.Union([
  TextUIPartSchema,
  ReasoningUIPartSchema,
  StepStartUIPartSchema,
  StepFinishUIPartSchema,
  FileUIPartSchema,
  SourceUrlUIPartSchema,
  SourceDocumentUIPartSchema,
  ToolUIPartSchema,
  DataUIPartSchema,
]);

export const UIMessageSchema = t.Object({
  id: t.String(),
  role: t.Union([
    t.Literal('user'),
    t.Literal('assistant'),
    t.Literal('system'),
  ]),
  metadata: t.Optional(t.Any()),
  parts: t.Array(UIMessagePartSchema),
});