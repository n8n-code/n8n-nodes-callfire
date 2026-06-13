import type { INodeProperties } from 'n8n-workflow';

export const webhooksDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					]
				}
			},
			"options": [
				{
					"name": "Find Webhooks",
					"value": "Find Webhooks",
					"action": "Find webhooks",
					"description": "Searches all webhooks available for a current user. Searches by name, resource, event, callback URL, or whether they are enabled. Returns a paged list of Webhooks",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/webhooks"
						}
					}
				},
				{
					"name": "Create Webhook",
					"value": "Create Webhook",
					"action": "Create a webhook",
					"description": "Create a Webhook for notification in the CallFire system. Use the webhooks API to receive notifications of important CallFire events. Select the resource to listen to, and then choose the resource events to receive notifications on. When an event triggers, a POST will be made to the callback URL with a payload of notification information. Available resources and their events include 'CccCampaign': ['started', 'stopped', 'finished'], 'CallBroadcast': ['started', 'stopped', 'finished'], 'TextBroadcast': ['started', 'stopped', 'finished'], 'OutboundCall': ['finished'], 'InboundCall': ['finished'], 'OutboundText': ['finished'], 'InboundText': ['finished'], 'ContactList': ['validationFinished', 'validationFailed'], 'MonthlyRenewal': ['failed', 'finished'], 'LowBalance': ['failed', 'finished']. Webhooks support secret token which is used as signing key to HmacSHA1 hash of json payload which is returned in 'X-CallFire-Signature' header. This header can be used to verify callback POST is coming from CallFire. See [security guide](https://developers.callfire.com/security-guide.html)",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/webhooks"
						}
					}
				},
				{
					"name": "Find Webhook Resources",
					"value": "Find Webhook Resources",
					"action": "Find webhook resources",
					"description": "Searches for webhook resources. Available resources include 'CccCampaign': ['started', 'stopped', 'finished'], 'CallBroadcast': ['started', 'stopped', 'finished'], 'TextBroadcast': ['started', 'stopped', 'finished'], 'OutboundCall': ['finished'], 'InboundCall': ['finished'], 'OutboundText': ['finished'], 'InboundText': ['finished'], 'ContactList': ['validationFinished', 'validationFailed'], 'MonthlyRenewal': ['failed', 'finished'], 'LowBalance': ['failed', 'finished']",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/webhooks/resources"
						}
					}
				},
				{
					"name": "Get Webhook Resource",
					"value": "Get Webhook Resource",
					"action": "Find specific webhook resource",
					"description": "Returns information about supported events for a given webhook resource",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/webhooks/resources/{{$parameter[\"resource\"]}}"
						}
					}
				},
				{
					"name": "Delete Webhook",
					"value": "Delete Webhook",
					"action": "Delete a webhook",
					"description": "Deletes a webhook instance. Will be removed permanently",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/webhooks/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Webhook",
					"value": "Get Webhook",
					"action": "Find a specific webhook",
					"description": "Returns a single Webhook instance for a given webhook id",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/webhooks/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Webhook",
					"value": "Update Webhook",
					"action": "Update a webhook",
					"description": "Updates the information in existing webhook",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/webhooks/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /webhooks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Find Webhooks"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "Limit fields received in response. E.g. fields: id, name or fields items (id, name), see more at [partial response](https://developers.callfire.com/docs.html#partial-response) page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Find Webhooks"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "To set the maximum number of records to return in a paged list response. The default is 100",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Find Webhooks"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "Offset to the start of a given page. The default is 0. Check [pagination](https://developers.callfire.com/docs.html#pagination) page for more information about pagination in CallFire API.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Find Webhooks"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "A name of a webhook",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Find Webhooks"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"description": "A name of a resource, available values: 'CccCampaign', 'CallBroadcast', 'TextBroadcast',  'OutboundCall', 'OutboundText', 'InboundCall', 'InboundText', 'ContactList'",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "resource",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Find Webhooks"
					]
				}
			}
		},
		{
			"displayName": "Event",
			"name": "event",
			"description": "A name of event, available values: 'started', 'stopped', 'finished'",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "event",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Find Webhooks"
					]
				}
			}
		},
		{
			"displayName": "Callback",
			"name": "callback",
			"description": "A callback URL",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "callback",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Find Webhooks"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"description": "Specifies whether webhook is enabled",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "enabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Find Webhooks"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Find Webhooks"
					]
				}
			}
		},
		{
			"displayName": "POST /webhooks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"displayName": "Callback",
			"name": "callback",
			"type": "string",
			"default": "",
			"description": "URL that webhook will send POST to on resource event trigger",
			"routing": {
				"send": {
					"property": "callback",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"displayName": "Created At",
			"name": "createdAt",
			"type": "number",
			"default": 0,
			"description": "A time when the given resource was created, formatted in unix time milliseconds (read only). Example: 1473781817000",
			"routing": {
				"send": {
					"property": "createdAt",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"type": "boolean",
			"default": true,
			"description": "A parameter which allows the webhook to send requests to unknown ssl endpoints (ssl certificate verification is disabled)",
			"routing": {
				"send": {
					"property": "enabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"displayName": "Events",
			"name": "events",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Comma separated list of events on resource that will trigger callbacks (ex: STARTED, STOPPED, FINISHED, etc...). ",
			"routing": {
				"send": {
					"property": "events",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"displayName": "Expires At",
			"name": "expiresAt",
			"type": "number",
			"default": 0,
			"description": "~",
			"routing": {
				"send": {
					"property": "expiresAt",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"type": "string",
			"default": "",
			"description": "A limit callback response to a particular fields",
			"routing": {
				"send": {
					"property": "fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"description": "An id of a webhook",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "A name of a webhook",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"displayName": "Non Strict SSL",
			"name": "nonStrictSsl",
			"type": "boolean",
			"default": true,
			"description": "A parameter which allows the webhook to send requests to unknown ssl endpoints (ssl certificate verification is disabled)",
			"routing": {
				"send": {
					"property": "nonStrictSsl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "string",
			"default": "",
			"description": "A resource name that webhook is watching events on. Use GET /webhooks/resources to determine resources and events available (ex: InboundCall, OutboundCall, InboundText, OutboundText, CallBroadcast, TextBroadcast, etc...)",
			"routing": {
				"send": {
					"property": "resource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"displayName": "Secret",
			"name": "secret",
			"type": "string",
			"default": "",
			"description": "Webhook secret token which is used as a signing key to HmacSHA1 hash of json payload which is returned in 'X-CallFire-Signature' header. This header can be used to verify callback POST is coming from CallFire. See [security guide](https://developers.callfire.com/security-guide.html)",
			"routing": {
				"send": {
					"property": "secret",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"displayName": "Single Use",
			"name": "singleUse",
			"type": "boolean",
			"default": true,
			"description": "If true is set then webhook triggers only once. Afterwards the webhook will be deleted",
			"routing": {
				"send": {
					"property": "singleUse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"displayName": "Updated At",
			"name": "updatedAt",
			"type": "number",
			"default": 0,
			"description": "A time when the given resource was updated, formatted in unix time milliseconds (read only). Example: 1473781817000",
			"routing": {
				"send": {
					"property": "updatedAt",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"displayName": "GET /webhooks/resources",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Find Webhook Resources"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "Limit fields received in response. E.g. fields: id, name or fields items (id, name), see more at [partial response](https://developers.callfire.com/docs.html#partial-response) page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Find Webhook Resources"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Find Webhook Resources"
					]
				}
			}
		},
		{
			"displayName": "GET /webhooks/resources/{resource}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Get Webhook Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "A name of a webhook resource. Available resources include 'CccCampaign': ['started', 'stopped', 'finished'], 'CallBroadcast': ['started', 'stopped', 'finished'], 'TextBroadcast': ['started', 'stopped', 'finished'], 'OutboundCall': ['finished'], 'InboundCall': ['finished'], 'OutboundText': ['finished'], 'InboundText': ['finished'], 'ContactList': ['validationFinished', 'validationFailed'], 'MonthlyRenewal': ['failed', 'finished'], 'LowBalance': ['failed', 'finished']",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Get Webhook Resource"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "Limit fields received in response. E.g. fields: id, name or fields items (id, name), see more at [partial response](https://developers.callfire.com/docs.html#partial-response) page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Get Webhook Resource"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Get Webhook Resource"
					]
				}
			}
		},
		{
			"displayName": "DELETE /webhooks/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Delete Webhook"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An Id of a webhook",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Delete Webhook"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Delete Webhook"
					]
				}
			}
		},
		{
			"displayName": "GET /webhooks/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Get Webhook"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a webhook",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Get Webhook"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "Limit fields received in response. E.g. fields: id, name or fields items (id, name), see more at [partial response](https://developers.callfire.com/docs.html#partial-response) page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Get Webhook"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Get Webhook"
					]
				}
			}
		},
		{
			"displayName": "PUT /webhooks/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a webhook",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "Callback",
			"name": "callback",
			"type": "string",
			"default": "",
			"description": "URL that webhook will send POST to on resource event trigger",
			"routing": {
				"send": {
					"property": "callback",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "Created At",
			"name": "createdAt",
			"type": "number",
			"default": 0,
			"description": "A time when the given resource was created, formatted in unix time milliseconds (read only). Example: 1473781817000",
			"routing": {
				"send": {
					"property": "createdAt",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"type": "boolean",
			"default": true,
			"description": "A parameter which allows the webhook to send requests to unknown ssl endpoints (ssl certificate verification is disabled)",
			"routing": {
				"send": {
					"property": "enabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "Events",
			"name": "events",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Comma separated list of events on resource that will trigger callbacks (ex: STARTED, STOPPED, FINISHED, etc...). ",
			"routing": {
				"send": {
					"property": "events",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "Expires At",
			"name": "expiresAt",
			"type": "number",
			"default": 0,
			"description": "~",
			"routing": {
				"send": {
					"property": "expiresAt",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"type": "string",
			"default": "",
			"description": "A limit callback response to a particular fields",
			"routing": {
				"send": {
					"property": "fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"description": "An id of a webhook",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "A name of a webhook",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "Non Strict SSL",
			"name": "nonStrictSsl",
			"type": "boolean",
			"default": true,
			"description": "A parameter which allows the webhook to send requests to unknown ssl endpoints (ssl certificate verification is disabled)",
			"routing": {
				"send": {
					"property": "nonStrictSsl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "string",
			"default": "",
			"description": "A resource name that webhook is watching events on. Use GET /webhooks/resources to determine resources and events available (ex: InboundCall, OutboundCall, InboundText, OutboundText, CallBroadcast, TextBroadcast, etc...)",
			"routing": {
				"send": {
					"property": "resource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "Secret",
			"name": "secret",
			"type": "string",
			"default": "",
			"description": "Webhook secret token which is used as a signing key to HmacSHA1 hash of json payload which is returned in 'X-CallFire-Signature' header. This header can be used to verify callback POST is coming from CallFire. See [security guide](https://developers.callfire.com/security-guide.html)",
			"routing": {
				"send": {
					"property": "secret",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "Single Use",
			"name": "singleUse",
			"type": "boolean",
			"default": true,
			"description": "If true is set then webhook triggers only once. Afterwards the webhook will be deleted",
			"routing": {
				"send": {
					"property": "singleUse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "Updated At",
			"name": "updatedAt",
			"type": "number",
			"default": 0,
			"description": "A time when the given resource was updated, formatted in unix time milliseconds (read only). Example: 1473781817000",
			"routing": {
				"send": {
					"property": "updatedAt",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
];
