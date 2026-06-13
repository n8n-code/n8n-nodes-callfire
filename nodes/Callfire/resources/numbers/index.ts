import type { INodeProperties } from 'n8n-workflow';

export const numbersDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					]
				}
			},
			"options": [
				{
					"name": "Find Number Leases",
					"value": "Find Number Leases",
					"action": "Find leases",
					"description": "Searches for all numbers leased by account user. This API is useful for finding all numbers currently owned by the user. Returns a paged list of number leases.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/numbers/leases"
						}
					}
				},
				{
					"name": "Find Number Lease Configs",
					"value": "Find Number Lease Configs",
					"action": "Find lease configs",
					"description": "Searches for all number lease configs for the user. Returns a paged list of NumberConfig",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/numbers/leases/configs"
						}
					}
				},
				{
					"name": "Get Number Lease Config",
					"value": "Get Number Lease Config",
					"action": "Find a specific lease config",
					"description": "Returns a single NumberConfig instance for a given number lease",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/numbers/leases/configs/{{$parameter[\"number\"]}}"
						}
					}
				},
				{
					"name": "Update Number Lease Config",
					"value": "Update Number Lease Config",
					"action": "Update a lease config",
					"description": "Updates a phone number lease configuration. Use this API endpoint to add an Inbound IVR or Call Tracking feature to a CallFire phone number. Call tracking configuration allows you to track the incoming calls, to analyze and to respond customers using sms or voice replies. For more information see [call tracking page](https://www.callfire.com/products/call-tracking)",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/numbers/leases/configs/{{$parameter[\"number\"]}}"
						}
					}
				},
				{
					"name": "Get Number Lease",
					"value": "Get Number Lease",
					"action": "Find a specific lease",
					"description": "Returns a single NumberLease instance for a given number",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/numbers/leases/{{$parameter[\"number\"]}}"
						}
					}
				},
				{
					"name": "Update Number Lease",
					"value": "Update Number Lease",
					"action": "Update a lease",
					"description": "Updates a number lease instance. Ability to turn on/off autoRenew and toggle call/text features for a particular number",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/numbers/leases/{{$parameter[\"number\"]}}"
						}
					}
				},
				{
					"name": "Find Numbers Local",
					"value": "Find Numbers Local",
					"action": "Find local numbers",
					"description": "Searches for numbers available for purchase in CallFire local numbers catalog . At least one additional parameter is required. User may filter local numbers by their region information. If all numbers with desirable zip code is already busy search will return available numbers with nearest zip code.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/numbers/local"
						}
					}
				},
				{
					"name": "Find Number Regions",
					"value": "Find Number Regions",
					"action": "Find number regions",
					"description": "Searches for region information. Use this API to obtain detailed region information that can be used to query for more specific phone numbers than a general query.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/numbers/regions"
						}
					}
				},
				{
					"name": "Find Numbers Tollfree",
					"value": "Find Numbers Tollfree",
					"action": "Find tollfree numbers",
					"description": "Searches for the toll free numbers which are available for purchase in the CallFire catalog",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/numbers/tollfree"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /numbers/leases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Number Leases"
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
						"Numbers"
					],
					"operation": [
						"Find Number Leases"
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
						"Numbers"
					],
					"operation": [
						"Find Number Leases"
					]
				}
			}
		},
		{
			"displayName": "Prefix",
			"name": "prefix",
			"description": "A 4-7 digit prefix",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "prefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Number Leases"
					]
				}
			}
		},
		{
			"displayName": "City",
			"name": "city",
			"description": "A city name",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "city",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Number Leases"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"description": "A two-letter state code. Example: CA, IL, etc.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "state",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Number Leases"
					]
				}
			}
		},
		{
			"displayName": "Zipcode",
			"name": "zipcode",
			"description": "A five-digit Zipcode",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "zipcode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Number Leases"
					]
				}
			}
		},
		{
			"displayName": "Label Name",
			"name": "labelName",
			"description": "A label name",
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
						"Numbers"
					],
					"operation": [
						"Find Number Leases"
					]
				}
			}
		},
		{
			"displayName": "Toll Free",
			"name": "tollFree",
			"description": "~",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "tollFree",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Number Leases"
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
						"Numbers"
					],
					"operation": [
						"Find Number Leases"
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
						"Numbers"
					],
					"operation": [
						"Find Number Leases"
					]
				}
			}
		},
		{
			"displayName": "GET /numbers/leases/configs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Number Lease Configs"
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
						"Numbers"
					],
					"operation": [
						"Find Number Lease Configs"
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
						"Numbers"
					],
					"operation": [
						"Find Number Lease Configs"
					]
				}
			}
		},
		{
			"displayName": "Prefix",
			"name": "prefix",
			"description": "A 4-7 digit prefix",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "prefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Number Lease Configs"
					]
				}
			}
		},
		{
			"displayName": "City",
			"name": "city",
			"description": "A city name",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "city",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Number Lease Configs"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"description": "A two-letter state code. Example: CA, IL, etc.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "state",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Number Lease Configs"
					]
				}
			}
		},
		{
			"displayName": "Zipcode",
			"name": "zipcode",
			"description": "A five-digit Zipcode",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "zipcode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Number Lease Configs"
					]
				}
			}
		},
		{
			"displayName": "Label Name",
			"name": "labelName",
			"description": "A label name",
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
						"Numbers"
					],
					"operation": [
						"Find Number Lease Configs"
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
						"Numbers"
					],
					"operation": [
						"Find Number Lease Configs"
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
						"Numbers"
					],
					"operation": [
						"Find Number Lease Configs"
					]
				}
			}
		},
		{
			"displayName": "GET /numbers/leases/configs/{number}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Get Number Lease Config"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"required": true,
			"description": "A phone number in E.164 format (11-digit). Example: 12132000384",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Get Number Lease Config"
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
						"Numbers"
					],
					"operation": [
						"Get Number Lease Config"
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
						"Numbers"
					],
					"operation": [
						"Get Number Lease Config"
					]
				}
			}
		},
		{
			"displayName": "PUT /numbers/leases/configs/{number}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Update Number Lease Config"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"required": true,
			"description": "A phone number in E.164 format (11-digit) which needs to be verified. Example: 12132000384",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Update Number Lease Config"
					]
				}
			}
		},
		{
			"displayName": "Call Tracking Config",
			"name": "callTrackingConfig",
			"type": "json",
			"default": "{\n  \"googleAnalytics\": {},\n  \"transferNumbers\": [\n    null\n  ],\n  \"weeklySchedule\": {\n    \"daysOfWeek\": [\n      null\n    ],\n    \"startTimeOfDay\": {},\n    \"stopTimeOfDay\": {}\n  }\n}",
			"description": "Call tracking configuration allows you track incoming calls, analyze, respond to customers using sms or voice replies. For more information see [call tracking page](https://www.callfire.com/products/call-tracking)",
			"routing": {
				"send": {
					"property": "callTrackingConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Update Number Lease Config"
					]
				}
			}
		},
		{
			"displayName": "Config Type",
			"name": "configType",
			"type": "options",
			"default": "IVR",
			"description": "A type of config. Available values: TRACKING, IVR",
			"options": [
				{
					"name": "IVR",
					"value": "IVR"
				},
				{
					"name": "TRACKING",
					"value": "TRACKING"
				}
			],
			"routing": {
				"send": {
					"property": "configType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Update Number Lease Config"
					]
				}
			}
		},
		{
			"displayName": "Ivr Inbound Config",
			"name": "ivrInboundConfig",
			"type": "json",
			"default": "{}",
			"description": "~",
			"routing": {
				"send": {
					"property": "ivrInboundConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Update Number Lease Config"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"type": "string",
			"default": "",
			"description": "Phone number in E.164 format (11-digit). Example: 12132000384",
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
						"Numbers"
					],
					"operation": [
						"Update Number Lease Config"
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
						"Numbers"
					],
					"operation": [
						"Update Number Lease Config"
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
						"Numbers"
					],
					"operation": [
						"Update Number Lease Config"
					]
				}
			}
		},
		{
			"displayName": "GET /numbers/leases/{number}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Get Number Lease"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"required": true,
			"description": "A phone number in E.164 format (11-digit). Example: 12132000384",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Get Number Lease"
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
						"Numbers"
					],
					"operation": [
						"Get Number Lease"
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
						"Numbers"
					],
					"operation": [
						"Get Number Lease"
					]
				}
			}
		},
		{
			"displayName": "PUT /numbers/leases/{number}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Update Number Lease"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"required": true,
			"description": "A phone number in E.164 format (11-digit). Example: 12132000384",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Update Number Lease"
					]
				}
			}
		},
		{
			"displayName": "Auto Renew",
			"name": "autoRenew",
			"type": "boolean",
			"default": true,
			"description": "Enables the auto renewal of number lease at end of each billing cycle",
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
						"Numbers"
					],
					"operation": [
						"Update Number Lease"
					]
				}
			}
		},
		{
			"displayName": "Call Feature Status",
			"name": "callFeatureStatus",
			"type": "options",
			"default": "UNSUPPORTED",
			"description": "A status of a call feature. Available values: DISABLED, ENABLED",
			"options": [
				{
					"name": "UNSUPPORTED",
					"value": "UNSUPPORTED"
				},
				{
					"name": "PENDING",
					"value": "PENDING"
				},
				{
					"name": "DISABLED",
					"value": "DISABLED"
				},
				{
					"name": "ENABLED",
					"value": "ENABLED"
				}
			],
			"routing": {
				"send": {
					"property": "callFeatureStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Update Number Lease"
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
						"Numbers"
					],
					"operation": [
						"Update Number Lease"
					]
				}
			}
		},
		{
			"displayName": "Lease Begin",
			"name": "leaseBegin",
			"type": "number",
			"default": 0,
			"description": "A date and time of a lease start. Timestamp, formatted in unix time milliseconds (read only). Example: 1473781817000",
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
						"Numbers"
					],
					"operation": [
						"Update Number Lease"
					]
				}
			}
		},
		{
			"displayName": "Lease End",
			"name": "leaseEnd",
			"type": "number",
			"default": 0,
			"description": "A data and time of a lease finish. Timestamp, formatted in unix time milliseconds (read only). Example: 1473781817000",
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
						"Numbers"
					],
					"operation": [
						"Update Number Lease"
					]
				}
			}
		},
		{
			"displayName": "National Format",
			"name": "nationalFormat",
			"type": "string",
			"default": "",
			"description": "Formatted number with a country code",
			"routing": {
				"send": {
					"property": "nationalFormat",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Update Number Lease"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"type": "string",
			"default": "",
			"description": "A phone number in E.164 format (11-digit). Example: 12132000384",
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
						"Numbers"
					],
					"operation": [
						"Update Number Lease"
					]
				}
			}
		},
		{
			"displayName": "Region",
			"name": "region",
			"type": "json",
			"default": "{}",
			"description": "Every local number associated with a region. You can query regions to use them in subsequent purchase requests",
			"routing": {
				"send": {
					"property": "region",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Update Number Lease"
					]
				}
			}
		},
		{
			"displayName": "Send Email On Create",
			"name": "sendEmailOnCreate",
			"type": "boolean",
			"default": true,
			"description": "~",
			"routing": {
				"send": {
					"property": "sendEmailOnCreate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Update Number Lease"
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
						"Numbers"
					],
					"operation": [
						"Update Number Lease"
					]
				}
			}
		},
		{
			"displayName": "Text Feature Status",
			"name": "textFeatureStatus",
			"type": "options",
			"default": "UNSUPPORTED",
			"description": "A status of a text feature. Available values: DISABLED, ENABLED",
			"options": [
				{
					"name": "UNSUPPORTED",
					"value": "UNSUPPORTED"
				},
				{
					"name": "PENDING",
					"value": "PENDING"
				},
				{
					"name": "DISABLED",
					"value": "DISABLED"
				},
				{
					"name": "ENABLED",
					"value": "ENABLED"
				}
			],
			"routing": {
				"send": {
					"property": "textFeatureStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Update Number Lease"
					]
				}
			}
		},
		{
			"displayName": "Toll Free",
			"name": "tollFree",
			"type": "boolean",
			"default": true,
			"description": "A  toll-free number",
			"routing": {
				"send": {
					"property": "tollFree",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Update Number Lease"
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
						"Numbers"
					],
					"operation": [
						"Update Number Lease"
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
						"Numbers"
					],
					"operation": [
						"Update Number Lease"
					]
				}
			}
		},
		{
			"displayName": "GET /numbers/local",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Numbers Local"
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
						"Numbers"
					],
					"operation": [
						"Find Numbers Local"
					]
				}
			}
		},
		{
			"displayName": "Prefix",
			"name": "prefix",
			"description": "A 4-7 digit prefix",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "prefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Numbers Local"
					]
				}
			}
		},
		{
			"displayName": "City",
			"name": "city",
			"description": "A city name",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "city",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Numbers Local"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"description": "A two-letter state code. Example: CA, IL, etc.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "state",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Numbers Local"
					]
				}
			}
		},
		{
			"displayName": "Zipcode",
			"name": "zipcode",
			"description": "A five-digit Zipcode",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "zipcode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Numbers Local"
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
						"Numbers"
					],
					"operation": [
						"Find Numbers Local"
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
						"Numbers"
					],
					"operation": [
						"Find Numbers Local"
					]
				}
			}
		},
		{
			"displayName": "GET /numbers/regions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Number Regions"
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
						"Numbers"
					],
					"operation": [
						"Find Number Regions"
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
						"Numbers"
					],
					"operation": [
						"Find Number Regions"
					]
				}
			}
		},
		{
			"displayName": "Prefix",
			"name": "prefix",
			"description": "A 4-7 digit prefix",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "prefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Number Regions"
					]
				}
			}
		},
		{
			"displayName": "City",
			"name": "city",
			"description": "A city name",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "city",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Number Regions"
					]
				}
			}
		},
		{
			"displayName": "City Prefix",
			"name": "cityPrefix",
			"description": "~",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cityPrefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Number Regions"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"description": "A two-letter state code. Example: CA, IL, etc.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "state",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Number Regions"
					]
				}
			}
		},
		{
			"displayName": "Zipcode",
			"name": "zipcode",
			"description": "A five-digit Zipcode",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "zipcode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Number Regions"
					]
				}
			}
		},
		{
			"displayName": "Country",
			"name": "country",
			"description": "~",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "country",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Number Regions"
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
						"Numbers"
					],
					"operation": [
						"Find Number Regions"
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
						"Numbers"
					],
					"operation": [
						"Find Number Regions"
					]
				}
			}
		},
		{
			"displayName": "GET /numbers/tollfree",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Numbers Tollfree"
					]
				}
			}
		},
		{
			"displayName": "Pattern",
			"name": "pattern",
			"description": "Filter toll free numbers by prefix, pattern must be 3 char long and should end with '*'. Examples: 8**, 85*, 87* (but 855 will fail because pattern must end with '*').",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pattern",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Numbers"
					],
					"operation": [
						"Find Numbers Tollfree"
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
						"Numbers"
					],
					"operation": [
						"Find Numbers Tollfree"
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
						"Numbers"
					],
					"operation": [
						"Find Numbers Tollfree"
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
						"Numbers"
					],
					"operation": [
						"Find Numbers Tollfree"
					]
				}
			}
		},
];
