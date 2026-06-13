import type { INodeProperties } from 'n8n-workflow';

export const keywordsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					]
				}
			},
			"options": [
				{
					"name": "Find Keywords",
					"value": "Find Keywords",
					"action": "Find keywords",
					"description": "Searches for all keywords available for purchase on the CallFire platform. If a keyword appears in the response, it is available for purchase. List the 'keywords' in a query parameter to search for multiple keywords (at least one keyword should be sent in request). Keyword should only consist of uppercase and lowercase letters and numbers. Number of characters must be greater than 2, but less than 65.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/keywords"
						}
					}
				},
				{
					"name": "Find Keyword Leases",
					"value": "Find Keyword Leases",
					"action": "Find keyword leases",
					"description": "Searches for all keywords owned by user. A keyword lease is the ownership information involving a keyword",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/keywords/leases"
						}
					}
				},
				{
					"name": "Find Keyword Lease Configs",
					"value": "Find Keyword Lease Configs",
					"action": "Find keyword lease configs",
					"description": "Searches for all keyword lease configs for the user. Returns a paged list of KeywordConfig",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/keywords/leases/configs"
						}
					}
				},
				{
					"name": "Get Keyword Lease Config",
					"value": "Get Keyword Lease Config",
					"action": "Find a specific keyword lease config",
					"description": "Returns a single KeywordConfig instance for a given keyword lease",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/keywords/leases/configs/{{$parameter[\"keyword\"]}}"
						}
					}
				},
				{
					"name": "Update Keyword Lease Config",
					"value": "Update Keyword Lease Config",
					"action": "Update a keyword lease config",
					"description": "Updates a keyword lease configuration. Use this API endpoint to enable/disable inbound SMS forwarding, set forward number. Forward number must be in E.164 format)",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/keywords/leases/configs/{{$parameter[\"keyword\"]}}"
						}
					}
				},
				{
					"name": "Get Keyword Lease By ID",
					"value": "Get Keyword Lease By ID",
					"action": "Find a keyword by id",
					"description": "Get keyword by id",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/keywords/leases/id/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Keyword Lease",
					"value": "Get Keyword Lease",
					"action": "Find a specific lease",
					"description": "Searches for all keywords owned by user",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/keywords/leases/{{$parameter[\"keyword\"]}}"
						}
					}
				},
				{
					"name": "Update Keyword Lease",
					"value": "Update Keyword Lease",
					"action": "Update a lease",
					"description": "Updates a keyword lease. Turns the autoRenew on/off. Configure double opt in feature. Add/remove contact list from keyword.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/keywords/leases/{{$parameter[\"keyword\"]}}"
						}
					}
				},
				{
					"name": "Is Keyword Available",
					"value": "Is Keyword Available",
					"action": "Check for a specific keyword",
					"description": "Searches for the specific keyword to purchase on the CallFire platform. Returns 'true' if keyword is available. Keyword should only consist of uppercase and lowercase letters and numbers. Number of characters must be greater than 2, but less than 65.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/keywords/{{$parameter[\"keyword\"]}}/available"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /keywords",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Find Keywords"
					]
				}
			}
		},
		{
			"displayName": "Keywords",
			"name": "keywords",
			"description": "A keyword to search for",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "keywords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Find Keywords"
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
						"Keywords"
					],
					"operation": [
						"Find Keywords"
					]
				}
			}
		},
		{
			"displayName": "GET /keywords/leases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Find Keyword Leases"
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
						"Keywords"
					],
					"operation": [
						"Find Keyword Leases"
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
						"Keywords"
					],
					"operation": [
						"Find Keyword Leases"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "Filter by part of Keyword name or Label name of Keyword",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Find Keyword Leases"
					]
				}
			}
		},
		{
			"displayName": "Label Name",
			"name": "labelName",
			"description": "An exact label name to search by",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "labelName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Find Keyword Leases"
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
						"Keywords"
					],
					"operation": [
						"Find Keyword Leases"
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
						"Keywords"
					],
					"operation": [
						"Find Keyword Leases"
					]
				}
			}
		},
		{
			"displayName": "GET /keywords/leases/configs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Find Keyword Lease Configs"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "To set the maximum number of records to return in a paged list response. The default is 100",
			"default": 20,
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
						"Keywords"
					],
					"operation": [
						"Find Keyword Lease Configs"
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
						"Keywords"
					],
					"operation": [
						"Find Keyword Lease Configs"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "Filter by part of Keyword name or Label name of Keyword",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Find Keyword Lease Configs"
					]
				}
			}
		},
		{
			"displayName": "Label Name",
			"name": "labelName",
			"description": "An exact label name to search by",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "labelName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Find Keyword Lease Configs"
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
						"Keywords"
					],
					"operation": [
						"Find Keyword Lease Configs"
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
						"Keywords"
					],
					"operation": [
						"Find Keyword Lease Configs"
					]
				}
			}
		},
		{
			"displayName": "GET /keywords/leases/configs/{keyword}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Get Keyword Lease Config"
					]
				}
			}
		},
		{
			"displayName": "Keyword",
			"name": "keyword",
			"required": true,
			"description": "A Keyword to get KeywordConfig by",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Get Keyword Lease Config"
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
						"Keywords"
					],
					"operation": [
						"Get Keyword Lease Config"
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
						"Keywords"
					],
					"operation": [
						"Get Keyword Lease Config"
					]
				}
			}
		},
		{
			"displayName": "PUT /keywords/leases/configs/{keyword}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Update Keyword Lease Config"
					]
				}
			}
		},
		{
			"displayName": "Keyword",
			"name": "keyword",
			"required": true,
			"description": "To update a keyword lease config",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Update Keyword Lease Config"
					]
				}
			}
		},
		{
			"displayName": "Keyword",
			"name": "keyword",
			"type": "string",
			"default": "",
			"description": "~",
			"routing": {
				"send": {
					"property": "keyword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Update Keyword Lease Config"
					]
				}
			}
		},
		{
			"displayName": "Text Inbound Config",
			"name": "textInboundConfig",
			"type": "json",
			"default": "{}",
			"description": "~",
			"routing": {
				"send": {
					"property": "textInboundConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Update Keyword Lease Config"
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
						"Keywords"
					],
					"operation": [
						"Update Keyword Lease Config"
					]
				}
			}
		},
		{
			"displayName": "GET /keywords/leases/id/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Get Keyword Lease By ID"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "~",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Get Keyword Lease By ID"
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
						"Keywords"
					],
					"operation": [
						"Get Keyword Lease By ID"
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
						"Keywords"
					],
					"operation": [
						"Get Keyword Lease By ID"
					]
				}
			}
		},
		{
			"displayName": "GET /keywords/leases/{keyword}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Get Keyword Lease"
					]
				}
			}
		},
		{
			"displayName": "Keyword",
			"name": "keyword",
			"required": true,
			"description": "Keyword text that a lease is desired for",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Get Keyword Lease"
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
						"Keywords"
					],
					"operation": [
						"Get Keyword Lease"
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
						"Keywords"
					],
					"operation": [
						"Get Keyword Lease"
					]
				}
			}
		},
		{
			"displayName": "PUT /keywords/leases/{keyword}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Update Keyword Lease"
					]
				}
			}
		},
		{
			"displayName": "Keyword",
			"name": "keyword",
			"required": true,
			"description": "To update a keyword lease",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Update Keyword Lease"
					]
				}
			}
		},
		{
			"displayName": "Auto Renew",
			"name": "autoRenew",
			"type": "boolean",
			"default": true,
			"description": "Enables the auto renewal of a keyword lease at the end of each billing cycle",
			"routing": {
				"send": {
					"property": "autoRenew",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Update Keyword Lease"
					]
				}
			}
		},
		{
			"displayName": "Contact List ID",
			"name": "contactListId",
			"type": "number",
			"default": 0,
			"description": "Existing contact list ID",
			"routing": {
				"send": {
					"property": "contactListId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Update Keyword Lease"
					]
				}
			}
		},
		{
			"displayName": "Double Opt In Enabled",
			"name": "doubleOptInEnabled",
			"type": "boolean",
			"default": true,
			"description": "Enable/disable double opt in feature",
			"routing": {
				"send": {
					"property": "doubleOptInEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Update Keyword Lease"
					]
				}
			}
		},
		{
			"displayName": "Keyword",
			"name": "keyword",
			"type": "string",
			"default": "",
			"description": "A text used as a keyword",
			"routing": {
				"send": {
					"property": "keyword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Update Keyword Lease"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "~",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Update Keyword Lease"
					]
				}
			}
		},
		{
			"displayName": "Lease Begin",
			"name": "leaseBegin",
			"type": "number",
			"default": 0,
			"description": "A time of a lease timestamp, formatted in unix time milliseconds (read only). Example: 1473781817000 for Sat, 05 Jan 1985 14:03:37 GMT",
			"routing": {
				"send": {
					"property": "leaseBegin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Update Keyword Lease"
					]
				}
			}
		},
		{
			"displayName": "Lease End",
			"name": "leaseEnd",
			"type": "number",
			"default": 0,
			"description": "A date and time when the keyword lease is finishes. Timestamp, formatted in unix time milliseconds (read only). Example: 1473781817000",
			"routing": {
				"send": {
					"property": "leaseEnd",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Update Keyword Lease"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"type": "string",
			"default": "",
			"description": "A number assigned to keyword. Example: 12132212344",
			"routing": {
				"send": {
					"property": "number",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Update Keyword Lease"
					]
				}
			}
		},
		{
			"displayName": "Opt In Confirmation Message",
			"name": "optInConfirmationMessage",
			"type": "string",
			"default": "",
			"description": "Opt in confirmation message",
			"routing": {
				"send": {
					"property": "optInConfirmationMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Update Keyword Lease"
					]
				}
			}
		},
		{
			"displayName": "Short Code",
			"name": "shortCode",
			"type": "string",
			"default": "",
			"description": "A short code assigned to keyword. Example: 67076 (Deprecated - please use number instead)",
			"routing": {
				"send": {
					"property": "shortCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Update Keyword Lease"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "PENDING",
			"description": "A lease status. Available values: PENDING, ACTIVE, RELEASED, UNAVAILABLE",
			"options": [
				{
					"name": "PENDING",
					"value": "PENDING"
				},
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "RELEASED",
					"value": "RELEASED"
				},
				{
					"name": "UNAVAILABLE",
					"value": "UNAVAILABLE"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Update Keyword Lease"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "PLAN",
			"description": "~",
			"options": [
				{
					"name": "PLAN",
					"value": "PLAN"
				},
				{
					"name": "EXTRA",
					"value": "EXTRA"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Update Keyword Lease"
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
						"Keywords"
					],
					"operation": [
						"Update Keyword Lease"
					]
				}
			}
		},
		{
			"displayName": "GET /keywords/{keyword}/available",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Is Keyword Available"
					]
				}
			}
		},
		{
			"displayName": "Keyword",
			"name": "keyword",
			"required": true,
			"description": "To specify a keyword to search for. Example: SUN, MOON",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Keywords"
					],
					"operation": [
						"Is Keyword Available"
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
						"Keywords"
					],
					"operation": [
						"Is Keyword Available"
					]
				}
			}
		},
];
