import type { INodeProperties } from 'n8n-workflow';

export const reportsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					]
				}
			},
			"options": [
				{
					"name": "Get Delivery Reports",
					"value": "Get Delivery Reports",
					"action": "Get delivery reports by ad hoc criteria",
					"description": "Get delivery reports",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/reports/delivery"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /reports/delivery",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Delivery Reports"
					]
				}
			}
		},
		{
			"displayName": "Start Date",
			"name": "startDate",
			"description": "~",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "startDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Delivery Reports"
					]
				}
			}
		},
		{
			"displayName": "End Date",
			"name": "endDate",
			"description": "~",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "endDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Delivery Reports"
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
						"Reports"
					],
					"operation": [
						"Get Delivery Reports"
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
						"Reports"
					],
					"operation": [
						"Get Delivery Reports"
					]
				}
			}
		},
		{
			"displayName": "Campaign ID",
			"name": "campaignId",
			"description": "~",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "campaignId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Delivery Reports"
					]
				}
			}
		},
		{
			"displayName": "From Number",
			"name": "fromNumber",
			"description": "~",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fromNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Delivery Reports"
					]
				}
			}
		},
		{
			"displayName": "To Number",
			"name": "toNumber",
			"description": "~",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "toNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Delivery Reports"
					]
				}
			}
		},
		{
			"displayName": "Delivery Category",
			"name": "deliveryCategory",
			"description": "~",
			"default": "NO_DATA",
			"type": "options",
			"options": [
				{
					"name": "NO DATA",
					"value": "NO_DATA"
				},
				{
					"name": "OPTED OUT",
					"value": "OPTED_OUT"
				},
				{
					"name": "BOUNCED",
					"value": "BOUNCED"
				},
				{
					"name": "NO CREDITS",
					"value": "NO_CREDITS"
				},
				{
					"name": "DELIVERED",
					"value": "DELIVERED"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "deliveryCategory",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Delivery Reports"
					]
				}
			}
		},
		{
			"displayName": "Delivery State",
			"name": "deliveryState",
			"description": "~",
			"default": "DELIVERED",
			"type": "options",
			"options": [
				{
					"name": "DELIVERED",
					"value": "DELIVERED"
				},
				{
					"name": "UNSENT OPTED OUT GLOBAL",
					"value": "UNSENT_OPTED_OUT_GLOBAL"
				},
				{
					"name": "UNSENT OPTED OUT LOCAL",
					"value": "UNSENT_OPTED_OUT_LOCAL"
				},
				{
					"name": "UNSENT NO CREDITS",
					"value": "UNSENT_NO_CREDITS"
				},
				{
					"name": "GATEWAY REJECTED",
					"value": "GATEWAY_REJECTED"
				},
				{
					"name": "CARRIER REJECTED",
					"value": "CARRIER_REJECTED"
				},
				{
					"name": "NOT DELIVERED",
					"value": "NOT_DELIVERED"
				},
				{
					"name": "UNSENT INVALID NUMBER",
					"value": "UNSENT_INVALID_NUMBER"
				},
				{
					"name": "UNSENT BAD DATA",
					"value": "UNSENT_BAD_DATA"
				},
				{
					"name": "UNSENT FORCE STOPPED",
					"value": "UNSENT_FORCE_STOPPED"
				},
				{
					"name": "UNSENT PERIOD LIMIT",
					"value": "UNSENT_PERIOD_LIMIT"
				},
				{
					"name": "UNSENT INTERNATIONAL",
					"value": "UNSENT_INTERNATIONAL"
				},
				{
					"name": "UNSENT INVALID TIMEZONE OR DNC",
					"value": "UNSENT_INVALID_TIMEZONE_OR_DNC"
				},
				{
					"name": "UNSENT ALREADY SCRUBBED",
					"value": "UNSENT_ALREADY_SCRUBBED"
				},
				{
					"name": "UNSENT SYSTEM ERROR",
					"value": "UNSENT_SYSTEM_ERROR"
				},
				{
					"name": "UNSENT NO WIRELESS CARRIER",
					"value": "UNSENT_NO_WIRELESS_CARRIER"
				},
				{
					"name": "UNSENT MESSAGE TOO LONG",
					"value": "UNSENT_MESSAGE_TOO_LONG"
				},
				{
					"name": "UNSENT MESSAGE BLOCKED",
					"value": "UNSENT_MESSAGE_BLOCKED"
				},
				{
					"name": "UNSENT QUEUE LIMIT REACHED",
					"value": "UNSENT_QUEUE_LIMIT_REACHED"
				},
				{
					"name": "UNSENT TOKEN LIMIT REACHED",
					"value": "UNSENT_TOKEN_LIMIT_REACHED"
				},
				{
					"name": "UNSENT TIME LIMIT REACHED",
					"value": "UNSENT_TIME_LIMIT_REACHED"
				},
				{
					"name": "UNSENT SCHEDULER CAPACITY EXCEEDED",
					"value": "UNSENT_SCHEDULER_CAPACITY_EXCEEDED"
				},
				{
					"name": "SPAM DETECTED",
					"value": "SPAM_DETECTED"
				},
				{
					"name": "UNSENT NO GATEWAY",
					"value": "UNSENT_NO_GATEWAY"
				},
				{
					"name": "UNSENT DAILY LIMIT REACHED",
					"value": "UNSENT_DAILY_LIMIT_REACHED"
				},
				{
					"name": "ORIGINATED",
					"value": "ORIGINATED"
				},
				{
					"name": "SUBMITTED",
					"value": "SUBMITTED"
				},
				{
					"name": "FORWARDED",
					"value": "FORWARDED"
				},
				{
					"name": "NOT GIVEN",
					"value": "NOT_GIVEN"
				},
				{
					"name": "UNKNOWN",
					"value": "UNKNOWN"
				},
				{
					"name": "RETRY MMS AS SMS",
					"value": "RETRY_MMS_AS_SMS"
				},
				{
					"name": "QUEUED",
					"value": "QUEUED"
				},
				{
					"name": "QUEUED TRANSCODE",
					"value": "QUEUED_TRANSCODE"
				},
				{
					"name": "ORIGINAL",
					"value": "ORIGINAL"
				},
				{
					"name": "DUPE",
					"value": "DUPE"
				},
				{
					"name": "TRUNCATED",
					"value": "TRUNCATED"
				},
				{
					"name": "REQUEUED RATE LIMITED",
					"value": "REQUEUED_RATE_LIMITED"
				},
				{
					"name": "BUFFERED",
					"value": "BUFFERED"
				},
				{
					"name": "RATE LIMIT EXCEEDED",
					"value": "RATE_LIMIT_EXCEEDED"
				},
				{
					"name": "SERVICE UNAVAILABLE",
					"value": "SERVICE_UNAVAILABLE"
				},
				{
					"name": "SEND MMS AS SMS",
					"value": "SEND_MMS_AS_SMS"
				},
				{
					"name": "REQUEUED RECOVERABLE ERROR",
					"value": "REQUEUED_RECOVERABLE_ERROR"
				},
				{
					"name": "SEND WITH ADDITIONAL SPID",
					"value": "SEND_WITH_ADDITIONAL_SPID"
				},
				{
					"name": "UNSENT FREE TRIAL",
					"value": "UNSENT_FREE_TRIAL"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "deliveryState",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Delivery Reports"
					]
				}
			}
		},
		{
			"displayName": "Carrier",
			"name": "carrier",
			"description": "~",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "carrier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Delivery Reports"
					]
				}
			}
		},
		{
			"displayName": "Message Text",
			"name": "messageText",
			"description": "~",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "messageText",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Delivery Reports"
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
						"Reports"
					],
					"operation": [
						"Get Delivery Reports"
					]
				}
			}
		},
];
