import {
  NodeConnectionTypes,
  type INodeType,
  type INodeTypeDescription,
} from "n8n-workflow";

const show = (...operation: string[]) => ({ show: { operation } });

export class Verdika implements INodeType {
  description: INodeTypeDescription = {
    displayName: "Verdika",
    name: "verdika",
    icon: { light: "file:verdika.svg", dark: "file:verdika.dark.svg" },
    group: ["transform"],
    version: 1,
    subtitle: '={{ $parameter["operation"] }}',
    description: "Verify an action before it runs and keep an auditable record",
    defaults: { name: "Verdika" },
    usableAsTool: true,
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    credentials: [{ name: "verdikaApi", required: true }],
    requestDefaults: {
      baseURL: "https://verdika.pro",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    },
    properties: [
      {
        displayName: "Operation",
        name: "operation",
        type: "options",
        noDataExpression: true,
        default: "verify",
        options: [
          {
            name: "Get Record",
            value: "get",
            action: "Get an audit record",
            description: "Read a verification and what was done with it",
            routing: {
              request: {
                method: "GET",
                url: "=/v1/audit/{{encodeURIComponent($parameter.verificationId)}}",
              },
            },
          },
          {
            name: "Record Outcome",
            value: "outcome",
            action: "Record how an action turned out",
            description: "Add whether the action worked to the audit log",
            routing: {
              request: {
                method: "POST",
                url: "=/v1/audit/{{encodeURIComponent($parameter.verificationId)}}/outcome",
              },
            },
          },
          {
            name: "Record Resolution",
            value: "resolution",
            action: "Record whether an action was executed",
            description:
              "Add who decided, and whether the action ran, to the audit log",
            routing: {
              request: {
                method: "POST",
                url: "=/v1/audit/{{encodeURIComponent($parameter.verificationId)}}/resolution",
              },
            },
          },
          {
            name: "Verify Action",
            value: "verify",
            action: "Verify an action before it runs",
            description: "Get approve, review or block for a proposed action",
            routing: {
              request: { method: "POST", url: "/v1/verify", timeout: 120000 },
            },
          },
        ],
      },
      {
        displayName: "Action",
        name: "proposedAction",
        type: "string",
        required: true,
        default: "",
        placeholder: "e.g. Roll back release v2.3.1",
        description: "What the agent or workflow wants to do",
        displayOptions: show("verify"),
        routing: { send: { type: "body", property: "action" } },
      },
      {
        displayName: "Evidence",
        name: "evidence",
        type: "fixedCollection",
        typeOptions: { multipleValues: true },
        placeholder: "Add Evidence",
        default: {},
        displayOptions: show("verify"),
        options: [
          {
            name: "items",
            displayName: "Item",
            values: [
              {
                displayName: "Content",
                name: "content",
                type: "string",
                default: "",
                placeholder: "e.g. Error rate rose from 0.2% to 9%",
              },
              {
                displayName: "Source",
                name: "source",
                type: "string",
                default: "",
                placeholder: "e.g. Monitoring",
              },
            ],
          },
        ],
        routing: {
          send: {
            type: "body",
            property: "evidence",
            value: "={{ $value.items ?? [] }}",
          },
        },
      },
      {
        displayName: "Options",
        name: "options",
        type: "collection",
        placeholder: "Add option",
        default: {},
        displayOptions: show("verify"),
        options: [
          {
            displayName: "Agent Name",
            name: "agentName",
            type: "string",
            default: "",
            placeholder: "e.g. release-bot",
            routing: { send: { type: "body", property: "agent.name" } },
          },
          {
            displayName: "Alternatives",
            name: "alternatives",
            type: "string",
            typeOptions: {
              multipleValues: true,
              multipleValueButtonText: "Add Alternative",
            },
            default: [],
            placeholder: "e.g. Wait 24 hours",
            description:
              'Other options to compare. "Do not run it" is always added.',
            routing: { send: { type: "body", property: "alternatives" } },
          },
          {
            displayName: "Context",
            name: "context",
            type: "string",
            default: "",
            routing: { send: { type: "body", property: "context" } },
          },
          {
            displayName: "Language",
            name: "language",
            type: "options",
            default: "en",
            options: [
              { name: "English", value: "en" },
              { name: "Spanish", value: "es" },
            ],
            routing: { send: { type: "body", property: "language" } },
          },
        ],
      },
      {
        displayName: "Verification ID",
        name: "verificationId",
        type: "string",
        required: true,
        default: "",
        placeholder: "e.g. aud_1a2b3c4d5e6f7a8b",
        description: "The verification_id returned by Verify Action",
        displayOptions: show("get", "resolution", "outcome"),
      },
      {
        displayName: "Executed",
        name: "executed",
        type: "boolean",
        required: true,
        default: false,
        description: "Whether the action was run in the end",
        displayOptions: show("resolution"),
        routing: { send: { type: "body", property: "executed" } },
      },
      {
        displayName: "Success",
        name: "success",
        type: "boolean",
        required: true,
        default: false,
        description: "Whether the action worked",
        displayOptions: show("outcome"),
        routing: { send: { type: "body", property: "success" } },
      },
      {
        displayName: "Additional Fields",
        name: "resolutionFields",
        type: "collection",
        placeholder: "Add Field",
        default: {},
        displayOptions: show("resolution"),
        options: [
          {
            displayName: "Decided By",
            name: "decidedBy",
            type: "string",
            default: "",
            placeholder: "e.g. Ana Perez",
            description: "Person or system that made the final decision",
            routing: { send: { type: "body", property: "decided_by" } },
          },
          {
            displayName: "Note",
            name: "note",
            type: "string",
            default: "",
            routing: { send: { type: "body", property: "note" } },
          },
        ],
      },
      {
        displayName: "Additional Fields",
        name: "outcomeFields",
        type: "collection",
        placeholder: "Add Field",
        default: {},
        displayOptions: show("outcome"),
        options: [
          {
            displayName: "Note",
            name: "note",
            type: "string",
            default: "",
            routing: { send: { type: "body", property: "note" } },
          },
        ],
      },
    ],
  };
}
