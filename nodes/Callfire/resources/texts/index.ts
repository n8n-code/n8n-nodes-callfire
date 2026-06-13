import type { INodeProperties } from 'n8n-workflow';

export const textsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					]
				}
			},
			"options": [
				{
					"name": "Find Texts",
					"value": "Find Texts",
					"action": "Find texts",
					"description": "Searches for texts sent or received by user. Use \"campaignId=0\" parameter to query for all texts sent through the POST /texts API. See [call states and results](https://developers.callfire.com/results-responses-errors.html)",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/texts"
						}
					}
				},
				{
					"name": "Send Texts",
					"value": "Send Texts",
					"action": "Send texts",
					"description": "Use the /texts API to send individual texts quickly. By default all texts are going out from CallFire's dedicated short code. Example: 67076, 818818 etc",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/texts"
						}
					}
				},
				{
					"name": "Find Text Auto Replys",
					"value": "Find Text Auto Replys",
					"action": "Find auto replies",
					"description": "Find all text autoreplies created by user. Returns a paged list of TextAutoReply",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/texts/auto-replys"
						}
					}
				},
				{
					"name": "Create Text Auto Reply",
					"value": "Create Text Auto Reply",
					"action": "Create an auto reply",
					"description": "CallFire gives you possibility to set up auto reply messages for your numbers and keywords. You can set a general auto reply for anyone who texts your number, keyword, and/or include a text to match, so that the auto reply would be sent only to those who text the matched text",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/texts/auto-replys"
						}
					}
				},
				{
					"name": "Delete Text Auto Reply",
					"value": "Delete Text Auto Reply",
					"action": "Delete an auto reply",
					"description": "Deletes a text auto reply and removes the configuration. Can not delete a TextAutoReply which is currently active for a campaign",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/texts/auto-replys/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Text Auto Reply",
					"value": "Get Text Auto Reply",
					"action": "Find a specific auto reply",
					"description": "Returns a single TextAutoReply instance for a given text auto reply id",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/texts/auto-replys/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Find Text Broadcasts",
					"value": "Find Text Broadcasts",
					"action": "Find text broadcasts",
					"description": "Searches for all text broadcasts created by user. Can query on label, name, and the current running status of the campaign. Returns a paged list of text broadcasts",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/texts/broadcasts"
						}
					}
				},
				{
					"name": "Create Text Broadcast",
					"value": "Create Text Broadcast",
					"action": "Create a text broadcast",
					"description": "Creates a text broadcast campaign using the Text Broadcast API. Send a TextBroadcast object in the message body to detail a text broadcast campaign. A campaign can be created without contacts and with bare minimum configuration, but contacts have to be added further on to use the campaign. It supports scheduling, retry logic, pattern-based messages.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/texts/broadcasts"
						}
					}
				},
				{
					"name": "Get Text Broadcast",
					"value": "Get Text Broadcast",
					"action": "Find a specific text broadcast",
					"description": "Returns a single TextBroadcast instance for a given text broadcast id",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/texts/broadcasts/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Text Broadcast",
					"value": "Update Text Broadcast",
					"action": "Update a text broadcast",
					"description": "Allows modifying the configuration of existing text broadcast campaign. See TextBroadcast for more information on what can/can't be updated on this API",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/texts/broadcasts/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Archive Text Broadcast",
					"value": "Archive Text Broadcast",
					"action": "Archive text broadcast",
					"description": "Archives a text broadcast (and hides it in the search results)",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/texts/broadcasts/{{$parameter[\"id\"]}}/archive"
						}
					}
				},
				{
					"name": "Get Text Broadcast Batches",
					"value": "Get Text Broadcast Batches",
					"action": "Find batches in a text broadcast",
					"description": "This endpoint will enable the user to page through all of the batches for a particular text broadcast campaign",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/texts/broadcasts/{{$parameter[\"id\"]}}/batches"
						}
					}
				},
				{
					"name": "Add Text Broadcast Batch",
					"value": "Add Text Broadcast Batch",
					"action": "Add batches to a text broadcast",
					"description": "Allows adding an extra batches to an already created text broadcast campaign. The batches which being  added pass the CallFire validation process (unlike in the recipients version of this API). That is why using of a scrubDuplicates flag remove duplicates from your batch. Batches may be added as a contact list id, a list of contact ids, or a list of numbers",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/texts/broadcasts/{{$parameter[\"id\"]}}/batches"
						}
					}
				},
				{
					"name": "Add Text Broadcast Recipients",
					"value": "Add Text Broadcast Recipients",
					"action": "Add recipients to a text broadcast",
					"description": "Use this API to add recipients to a text broadcast which is already created. Post a list of Recipient objects to be immediately added to the text broadcast campaign. These contacts will not go through validation process, and will be acted upon as they are added. Recipients may be added as a list of contact ids, or list of numbers",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/texts/broadcasts/{{$parameter[\"id\"]}}/recipients"
						}
					}
				},
				{
					"name": "Start Text Broadcast",
					"value": "Start Text Broadcast",
					"action": "Start text broadcast",
					"description": "Starts a text broadcast",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/texts/broadcasts/{{$parameter[\"id\"]}}/start"
						}
					}
				},
				{
					"name": "Get Text Broadcast Stats",
					"value": "Get Text Broadcast Stats",
					"action": "Get statistics on text broadcast",
					"description": "Returns the broadcast statistics. Example: total number of the sent/received actions, total cost, number of remaining outbound actions, error count, etc",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/texts/broadcasts/{{$parameter[\"id\"]}}/stats"
						}
					}
				},
				{
					"name": "Stop Text Broadcast",
					"value": "Stop Text Broadcast",
					"action": "Stop text broadcast",
					"description": "Stops a text broadcast",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/texts/broadcasts/{{$parameter[\"id\"]}}/stop"
						}
					}
				},
				{
					"name": "Get Text Broadcast Texts",
					"value": "Get Text Broadcast Texts",
					"action": "Find texts in a text broadcast",
					"description": "This endpoint will enable the user to page through all of the texts for a particular text broadcast campaign",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/texts/broadcasts/{{$parameter[\"id\"]}}/texts"
						}
					}
				},
				{
					"name": "Toggle Text Broadcast Recipients Status",
					"value": "Toggle Text Broadcast Recipients Status",
					"action": "Disable/enable undialed recipients in broadcast",
					"description": "This operation lets the user to disable/enable undialed contacts in created broadcast",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/texts/broadcasts/{{$parameter[\"id\"]}}/toggleRecipientsStatus"
						}
					}
				},
				{
					"name": "Get Text",
					"value": "Get Text",
					"action": "Find a specific text",
					"description": "Returns a single Text instance for a given text id",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/texts/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /texts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Find Texts"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "List of Text ids to search for, if ids specified other query params ignored",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Find Texts"
					]
				}
			}
		},
		{
			"displayName": "Campaign ID",
			"name": "campaignId",
			"description": "An id of a campaign, queries for texts inside a particular campaign. Specify null to list texts of all campaigns or 0 for a default campaign",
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
						"Texts"
					],
					"operation": [
						"Find Texts"
					]
				}
			}
		},
		{
			"displayName": "Batch ID",
			"name": "batchId",
			"description": "An Id of a contact batch, queries for texts which are used in the particular contact batch",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "batchId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Find Texts"
					]
				}
			}
		},
		{
			"displayName": "From Number",
			"name": "fromNumber",
			"description": "A phone number in E.164 format (11-digit). Example: 12132000384, 67076",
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
						"Texts"
					],
					"operation": [
						"Find Texts"
					]
				}
			}
		},
		{
			"displayName": "To Number",
			"name": "toNumber",
			"description": "A phone number in E.164 format (11-digit). Example: 12132000384, 67076",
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
						"Texts"
					],
					"operation": [
						"Find Texts"
					]
				}
			}
		},
		{
			"displayName": "Label",
			"name": "label",
			"description": "A label of a text message",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "label",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Find Texts"
					]
				}
			}
		},
		{
			"displayName": "States",
			"name": "states",
			"description": "Expected text statuses in comma separated string, available values: READY, SELECTED, CALLBACK, FINISHED, DISABLED, DNC, DUP, INVALID, TIMEOUT, PERIOD_LIMIT. See [call states and results](https://developers.callfire.com/results-responses-errors.html)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "states",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Find Texts"
					]
				}
			}
		},
		{
			"displayName": "Results",
			"name": "results",
			"description": "Expected text results in comma separated string, available values: SENT, RECEIVED, DNT, TOO_BIG, INTERNAL_ERROR, CARRIER_ERROR, CARRIER_TEMP_ERROR, UNDIALED. See [call states and results](https://developers.callfire.com/results-responses-errors.html)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "results",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Find Texts"
					]
				}
			}
		},
		{
			"displayName": "Inbound",
			"name": "inbound",
			"description": "Specify true for inbound or false for outbounds. Do not specify this parameter if you need to get both inbound and outbound texts listed in response",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "inbound",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Find Texts"
					]
				}
			}
		},
		{
			"displayName": "Interval Begin",
			"name": "intervalBegin",
			"description": "Start of the find time interval, formatted in unix time milliseconds. Example: 1473781817000",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "intervalBegin",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Find Texts"
					]
				}
			}
		},
		{
			"displayName": "Interval End",
			"name": "intervalEnd",
			"description": "End of the find time interval, formatted in unix time milliseconds. Example: 1473781817000",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "intervalEnd",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Find Texts"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "To set the maximum number of records to return in a paged list response. The default is 100",
			"default": 10,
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
						"Texts"
					],
					"operation": [
						"Find Texts"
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
						"Texts"
					],
					"operation": [
						"Find Texts"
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
						"Texts"
					],
					"operation": [
						"Find Texts"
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
						"Texts"
					],
					"operation": [
						"Find Texts"
					]
				}
			}
		},
		{
			"displayName": "POST /texts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Send Texts"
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
						"Texts"
					],
					"operation": [
						"Send Texts"
					]
				}
			}
		},
		{
			"displayName": "Campaign ID",
			"name": "campaignId",
			"description": "Specifies a campaignId to send texts through a previously created campaign",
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
						"Texts"
					],
					"operation": [
						"Send Texts"
					]
				}
			}
		},
		{
			"displayName": "Default Message",
			"name": "defaultMessage",
			"description": "Text message can be overridden by TextRecipient.message field. If multiple recipients have the same text message to a different recipients it is better to specify a single default message and do not duplicate it in each recipient.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "defaultMessage",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Send Texts"
					]
				}
			}
		},
		{
			"displayName": "Strict Validation",
			"name": "strictValidation",
			"description": "Turns on strict validation for recipients",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "strictValidation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Send Texts"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{\n  \"media\": [\n    {}\n  ]\n}",
			"description": "A recipient of a text message. You should provide either phone number or contact id of existing contact",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Send Texts"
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
						"Texts"
					],
					"operation": [
						"Send Texts"
					]
				}
			}
		},
		{
			"displayName": "GET /texts/auto-replys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Find Text Auto Replys"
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
						"Texts"
					],
					"operation": [
						"Find Text Auto Replys"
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
						"Texts"
					],
					"operation": [
						"Find Text Auto Replys"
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
						"Texts"
					],
					"operation": [
						"Find Text Auto Replys"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"description": "Phone number in E.164 format (11-digit) which contains a TextAutoReply. Example: 12132000384. If number is empty then operator returns all autoreplies configured for the user's account",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Find Text Auto Replys"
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
						"Texts"
					],
					"operation": [
						"Find Text Auto Replys"
					]
				}
			}
		},
		{
			"displayName": "POST /texts/auto-replys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Create Text Auto Reply"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"description": "An id of a text auto reply",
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
						"Texts"
					],
					"operation": [
						"Create Text Auto Reply"
					]
				}
			}
		},
		{
			"displayName": "Keyword",
			"name": "keyword",
			"type": "string",
			"default": "",
			"description": "Setup autoreply for a given keyword",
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
						"Texts"
					],
					"operation": [
						"Create Text Auto Reply"
					]
				}
			}
		},
		{
			"displayName": "Match",
			"name": "match",
			"type": "string",
			"default": "",
			"description": "Text to match. If it is set then autoreply will be sent to a person who texted message with matched text. Case insensitive, if parameter is not specified then all texts will be matched",
			"routing": {
				"send": {
					"property": "match",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Create Text Auto Reply"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "message",
			"type": "string",
			"default": "",
			"description": "A text message to return as an auto reply",
			"routing": {
				"send": {
					"property": "message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Create Text Auto Reply"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"type": "string",
			"default": "",
			"description": "Setup autoreply for a given phone number, E.164 format (11-digit). Example: 12132000384",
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
						"Texts"
					],
					"operation": [
						"Create Text Auto Reply"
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
						"Texts"
					],
					"operation": [
						"Create Text Auto Reply"
					]
				}
			}
		},
		{
			"displayName": "DELETE /texts/auto-replys/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Delete Text Auto Reply"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a text auto reply",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Delete Text Auto Reply"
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
						"Texts"
					],
					"operation": [
						"Delete Text Auto Reply"
					]
				}
			}
		},
		{
			"displayName": "GET /texts/auto-replys/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Get Text Auto Reply"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a text auto reply",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Get Text Auto Reply"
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
						"Texts"
					],
					"operation": [
						"Get Text Auto Reply"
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
						"Texts"
					],
					"operation": [
						"Get Text Auto Reply"
					]
				}
			}
		},
		{
			"displayName": "GET /texts/broadcasts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Find Text Broadcasts"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "A name of text broadcast",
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
						"Texts"
					],
					"operation": [
						"Find Text Broadcasts"
					]
				}
			}
		},
		{
			"displayName": "Label",
			"name": "label",
			"description": "A label of a text broadcast",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "label",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Find Text Broadcasts"
					]
				}
			}
		},
		{
			"displayName": "Running",
			"name": "running",
			"description": "Returns broadcasts only in running state.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "running",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Find Text Broadcasts"
					]
				}
			}
		},
		{
			"displayName": "Scheduled",
			"name": "scheduled",
			"description": "Specify whether the campaigns should be scheduled or not",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "scheduled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Find Text Broadcasts"
					]
				}
			}
		},
		{
			"displayName": "Interval Begin",
			"name": "intervalBegin",
			"description": "Start of the find time interval, formatted in unix time milliseconds. Example: 1473781817000 for Sat, 05 Jan 1985 14:03:37 GMT",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "intervalBegin",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Find Text Broadcasts"
					]
				}
			}
		},
		{
			"displayName": "Interval End",
			"name": "intervalEnd",
			"description": "End of the find time interval, formatted in unix time milliseconds. Example: 1473781817000 for Sat, 05 Jan 1985 14:03:37 GMT",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "intervalEnd",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Find Text Broadcasts"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "To set the maximum number of records to return in a paged list response. The default is 100",
			"default": 10,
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
						"Texts"
					],
					"operation": [
						"Find Text Broadcasts"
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
						"Texts"
					],
					"operation": [
						"Find Text Broadcasts"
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
						"Texts"
					],
					"operation": [
						"Find Text Broadcasts"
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
						"Texts"
					],
					"operation": [
						"Find Text Broadcasts"
					]
				}
			}
		},
		{
			"displayName": "POST /texts/broadcasts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Create Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"description": "If true then starts the campaign immediately (not required).",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "start",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Create Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Strict Validation",
			"name": "strictValidation",
			"description": "Turns on strict validation for recipients. System will reply with BAD_REQUEST(400) if strictValidation = true and one of numbers didn't pass validation",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "strictValidation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Create Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Big Message Strategy",
			"name": "bigMessageStrategy",
			"type": "options",
			"default": "SEND_MULTIPLE",
			"description": "If message length exceeds 160 characters, multiple messages will be sent, SEND_MULTIPLE strategy is chosen by default. Available values: SEND_MULTIPLE - send text as multiple messages, DO_NOT_SEND - do not send text if it exceeds 160 characters, TRIM - trims text message to 160 characters",
			"options": [
				{
					"name": "SEND MULTIPLE",
					"value": "SEND_MULTIPLE"
				},
				{
					"name": "DO NOT SEND",
					"value": "DO_NOT_SEND"
				},
				{
					"name": "TRIM",
					"value": "TRIM"
				},
				{
					"name": "MMS",
					"value": "MMS"
				}
			],
			"routing": {
				"send": {
					"property": "bigMessageStrategy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Create Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "From Number",
			"name": "fromNumber",
			"type": "string",
			"default": "",
			"description": "A phone number in E.164 format (11-digit) or short code. Example: 12132000384, 67076, etc",
			"routing": {
				"send": {
					"property": "fromNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Create Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"description": "A unique id of a broadcast",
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
						"Texts"
					],
					"operation": [
						"Create Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A labels of a broadcast",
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
						"Texts"
					],
					"operation": [
						"Create Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Last Modified",
			"name": "lastModified",
			"type": "number",
			"default": 0,
			"description": "A time when the given resource was updated, formatted in unix time milliseconds (read only). Example: 1473781817000",
			"routing": {
				"send": {
					"property": "lastModified",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Create Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Local Time Restriction",
			"name": "localTimeRestriction",
			"type": "json",
			"default": "{}",
			"description": "Represents a range of time during which CallFire will send a call or text to recipients. Timeframe uses the local timezone of recipient's number",
			"routing": {
				"send": {
					"property": "localTimeRestriction",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Create Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Max Active",
			"name": "maxActive",
			"type": "number",
			"default": 0,
			"description": "A maximum number of texts that CallFire dials at once",
			"routing": {
				"send": {
					"property": "maxActive",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Create Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Media",
			"name": "media",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "~",
			"routing": {
				"send": {
					"property": "media",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Create Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "message",
			"type": "string",
			"default": "",
			"description": "A text message",
			"routing": {
				"send": {
					"property": "message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Create Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "A name of a broadcast",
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
						"Texts"
					],
					"operation": [
						"Create Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Recipients",
			"name": "recipients",
			"type": "json",
			"default": "[\n  {\n    \"media\": [\n      {}\n    ]\n  }\n]",
			"description": "Recipients of a text campaign, can be an existing contacts or a new one",
			"routing": {
				"send": {
					"property": "recipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Create Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Resume Next Day",
			"name": "resumeNextDay",
			"type": "boolean",
			"default": true,
			"description": "~",
			"routing": {
				"send": {
					"property": "resumeNextDay",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Create Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Schedules",
			"name": "schedules",
			"type": "json",
			"default": "[\n  {\n    \"daysOfWeek\": [\n      null\n    ],\n    \"startDate\": {},\n    \"startTimeOfDay\": {},\n    \"stopDate\": {},\n    \"stopTimeOfDay\": {}\n  }\n]",
			"description": "~",
			"routing": {
				"send": {
					"property": "schedules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Create Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "TEST",
			"description": "A status of a broadcast. SETUP - campaign isn't configured yet; START_PENDING - waiting for contact batch population; RUNNING - campaign is running; STOPPED - campaign is stopped; FINISHED - campaign is finished; ARCHIVED - campaign was archived",
			"options": [
				{
					"name": "TEST",
					"value": "TEST"
				},
				{
					"name": "SETUP",
					"value": "SETUP"
				},
				{
					"name": "START PENDING",
					"value": "START_PENDING"
				},
				{
					"name": "RUNNING",
					"value": "RUNNING"
				},
				{
					"name": "SCHEDULED",
					"value": "SCHEDULED"
				},
				{
					"name": "STOPPED",
					"value": "STOPPED"
				},
				{
					"name": "SUSPENDED",
					"value": "SUSPENDED"
				},
				{
					"name": "FINISHED",
					"value": "FINISHED"
				},
				{
					"name": "ARCHIVED",
					"value": "ARCHIVED"
				},
				{
					"name": "VALIDATING START",
					"value": "VALIDATING_START"
				},
				{
					"name": "VALIDATING EMAIL",
					"value": "VALIDATING_EMAIL"
				},
				{
					"name": "BLOCKED SUSPICIOUS",
					"value": "BLOCKED_SUSPICIOUS"
				},
				{
					"name": "DECLINED",
					"value": "DECLINED"
				},
				{
					"name": "APPROVED",
					"value": "APPROVED"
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
						"Texts"
					],
					"operation": [
						"Create Text Broadcast"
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
						"Texts"
					],
					"operation": [
						"Create Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "GET /texts/broadcasts/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Get Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a text broadcast",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Get Text Broadcast"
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
						"Texts"
					],
					"operation": [
						"Get Text Broadcast"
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
						"Texts"
					],
					"operation": [
						"Get Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "PUT /texts/broadcasts/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Update Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a text broadcast",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Update Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Strict Validation",
			"name": "strictValidation",
			"description": "Turns on strict validation for recipients. System will reply with BAD_REQUEST(400) if strictValidation = true and one of numbers didn't pass validation",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "strictValidation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Update Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Big Message Strategy",
			"name": "bigMessageStrategy",
			"type": "options",
			"default": "SEND_MULTIPLE",
			"description": "If message length exceeds 160 characters, multiple messages will be sent, SEND_MULTIPLE strategy is chosen by default. Available values: SEND_MULTIPLE - send text as multiple messages, DO_NOT_SEND - do not send text if it exceeds 160 characters, TRIM - trims text message to 160 characters",
			"options": [
				{
					"name": "SEND MULTIPLE",
					"value": "SEND_MULTIPLE"
				},
				{
					"name": "DO NOT SEND",
					"value": "DO_NOT_SEND"
				},
				{
					"name": "TRIM",
					"value": "TRIM"
				},
				{
					"name": "MMS",
					"value": "MMS"
				}
			],
			"routing": {
				"send": {
					"property": "bigMessageStrategy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Update Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "From Number",
			"name": "fromNumber",
			"type": "string",
			"default": "",
			"description": "A phone number in E.164 format (11-digit) or short code. Example: 12132000384, 67076, etc",
			"routing": {
				"send": {
					"property": "fromNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Update Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"description": "A unique id of a broadcast",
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
						"Texts"
					],
					"operation": [
						"Update Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A labels of a broadcast",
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
						"Texts"
					],
					"operation": [
						"Update Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Last Modified",
			"name": "lastModified",
			"type": "number",
			"default": 0,
			"description": "A time when the given resource was updated, formatted in unix time milliseconds (read only). Example: 1473781817000",
			"routing": {
				"send": {
					"property": "lastModified",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Update Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Local Time Restriction",
			"name": "localTimeRestriction",
			"type": "json",
			"default": "{}",
			"description": "Represents a range of time during which CallFire will send a call or text to recipients. Timeframe uses the local timezone of recipient's number",
			"routing": {
				"send": {
					"property": "localTimeRestriction",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Update Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Max Active",
			"name": "maxActive",
			"type": "number",
			"default": 0,
			"description": "A maximum number of texts that CallFire dials at once",
			"routing": {
				"send": {
					"property": "maxActive",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Update Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Media",
			"name": "media",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "~",
			"routing": {
				"send": {
					"property": "media",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Update Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "message",
			"type": "string",
			"default": "",
			"description": "A text message",
			"routing": {
				"send": {
					"property": "message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Update Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "A name of a broadcast",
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
						"Texts"
					],
					"operation": [
						"Update Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Recipients",
			"name": "recipients",
			"type": "json",
			"default": "[\n  {\n    \"media\": [\n      {}\n    ]\n  }\n]",
			"description": "Recipients of a text campaign, can be an existing contacts or a new one",
			"routing": {
				"send": {
					"property": "recipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Update Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Resume Next Day",
			"name": "resumeNextDay",
			"type": "boolean",
			"default": true,
			"description": "~",
			"routing": {
				"send": {
					"property": "resumeNextDay",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Update Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Schedules",
			"name": "schedules",
			"type": "json",
			"default": "[\n  {\n    \"daysOfWeek\": [\n      null\n    ],\n    \"startDate\": {},\n    \"startTimeOfDay\": {},\n    \"stopDate\": {},\n    \"stopTimeOfDay\": {}\n  }\n]",
			"description": "~",
			"routing": {
				"send": {
					"property": "schedules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Update Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "TEST",
			"description": "A status of a broadcast. SETUP - campaign isn't configured yet; START_PENDING - waiting for contact batch population; RUNNING - campaign is running; STOPPED - campaign is stopped; FINISHED - campaign is finished; ARCHIVED - campaign was archived",
			"options": [
				{
					"name": "TEST",
					"value": "TEST"
				},
				{
					"name": "SETUP",
					"value": "SETUP"
				},
				{
					"name": "START PENDING",
					"value": "START_PENDING"
				},
				{
					"name": "RUNNING",
					"value": "RUNNING"
				},
				{
					"name": "SCHEDULED",
					"value": "SCHEDULED"
				},
				{
					"name": "STOPPED",
					"value": "STOPPED"
				},
				{
					"name": "SUSPENDED",
					"value": "SUSPENDED"
				},
				{
					"name": "FINISHED",
					"value": "FINISHED"
				},
				{
					"name": "ARCHIVED",
					"value": "ARCHIVED"
				},
				{
					"name": "VALIDATING START",
					"value": "VALIDATING_START"
				},
				{
					"name": "VALIDATING EMAIL",
					"value": "VALIDATING_EMAIL"
				},
				{
					"name": "BLOCKED SUSPICIOUS",
					"value": "BLOCKED_SUSPICIOUS"
				},
				{
					"name": "DECLINED",
					"value": "DECLINED"
				},
				{
					"name": "APPROVED",
					"value": "APPROVED"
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
						"Texts"
					],
					"operation": [
						"Update Text Broadcast"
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
						"Texts"
					],
					"operation": [
						"Update Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "POST /texts/broadcasts/{id}/archive",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Archive Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a text broadcast to archive",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Archive Text Broadcast"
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
						"Texts"
					],
					"operation": [
						"Archive Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "GET /texts/broadcasts/{id}/batches",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Get Text Broadcast Batches"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a text broadcast",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Get Text Broadcast Batches"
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
						"Texts"
					],
					"operation": [
						"Get Text Broadcast Batches"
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
						"Texts"
					],
					"operation": [
						"Get Text Broadcast Batches"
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
						"Texts"
					],
					"operation": [
						"Get Text Broadcast Batches"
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
						"Texts"
					],
					"operation": [
						"Get Text Broadcast Batches"
					]
				}
			}
		},
		{
			"displayName": "POST /texts/broadcasts/{id}/batches",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Add Text Broadcast Batch"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a text broadcast",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Add Text Broadcast Batch"
					]
				}
			}
		},
		{
			"displayName": "Strict Validation",
			"name": "strictValidation",
			"description": "Turns on strict validation for recipients. System will reply with BAD_REQUEST(400) if strictValidation = true and one of numbers didn't pass validation",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "strictValidation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Add Text Broadcast Batch"
					]
				}
			}
		},
		{
			"displayName": "Contact List ID",
			"name": "contactListId",
			"type": "number",
			"default": 0,
			"description": "An id of existing contact list",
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
						"Texts"
					],
					"operation": [
						"Add Text Broadcast Batch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "A name of batch",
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
						"Texts"
					],
					"operation": [
						"Add Text Broadcast Batch"
					]
				}
			}
		},
		{
			"displayName": "Recipients",
			"name": "recipients",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "A list of Recipient objects. For each recipient you can set its phone number or existing contact id to use contact which already exists in account",
			"routing": {
				"send": {
					"property": "recipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Add Text Broadcast Batch"
					]
				}
			}
		},
		{
			"displayName": "Scrub Duplicates",
			"name": "scrubDuplicates",
			"type": "boolean",
			"default": true,
			"description": "Removes duplicate recipients from batch if true",
			"routing": {
				"send": {
					"property": "scrubDuplicates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Add Text Broadcast Batch"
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
						"Texts"
					],
					"operation": [
						"Add Text Broadcast Batch"
					]
				}
			}
		},
		{
			"displayName": "POST /texts/broadcasts/{id}/recipients",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Add Text Broadcast Recipients"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a text broadcast",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Add Text Broadcast Recipients"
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
						"Texts"
					],
					"operation": [
						"Add Text Broadcast Recipients"
					]
				}
			}
		},
		{
			"displayName": "Strict Validation",
			"name": "strictValidation",
			"description": "Turns on strict validation for recipients. System will reply with BAD_REQUEST(400) if strictValidation = true and one of numbers didn't pass validation",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "strictValidation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Add Text Broadcast Recipients"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{\n  \"media\": [\n    {}\n  ]\n}",
			"description": "A recipient of a text message. You should provide either phone number or contact id of existing contact",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Add Text Broadcast Recipients"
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
						"Texts"
					],
					"operation": [
						"Add Text Broadcast Recipients"
					]
				}
			}
		},
		{
			"displayName": "POST /texts/broadcasts/{id}/start",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Start Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a text broadcast to start",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Start Text Broadcast"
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
						"Texts"
					],
					"operation": [
						"Start Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "GET /texts/broadcasts/{id}/stats",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Get Text Broadcast Stats"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a text broadcast",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Get Text Broadcast Stats"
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
						"Texts"
					],
					"operation": [
						"Get Text Broadcast Stats"
					]
				}
			}
		},
		{
			"displayName": "Begin",
			"name": "begin",
			"description": "Start of a search find time interval, formatted in unix time milliseconds. Example: 1473781817000 for Sat, 05 Jan 1985 14:03:37 GMT",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "begin",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Get Text Broadcast Stats"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "End of a search time interval, formatted in unix time milliseconds. Example: 1473781817000 for Sat, 05 Jan 1985 14:03:37 GMT",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "end",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Get Text Broadcast Stats"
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
						"Texts"
					],
					"operation": [
						"Get Text Broadcast Stats"
					]
				}
			}
		},
		{
			"displayName": "POST /texts/broadcasts/{id}/stop",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Stop Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An Id of a text broadcast. To stop the broadcast",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Stop Text Broadcast"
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
						"Texts"
					],
					"operation": [
						"Stop Text Broadcast"
					]
				}
			}
		},
		{
			"displayName": "GET /texts/broadcasts/{id}/texts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Get Text Broadcast Texts"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a text broadcast",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Get Text Broadcast Texts"
					]
				}
			}
		},
		{
			"displayName": "Batch ID",
			"name": "batchId",
			"description": "~",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "batchId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Get Text Broadcast Texts"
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
						"Texts"
					],
					"operation": [
						"Get Text Broadcast Texts"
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
						"Texts"
					],
					"operation": [
						"Get Text Broadcast Texts"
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
						"Texts"
					],
					"operation": [
						"Get Text Broadcast Texts"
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
						"Texts"
					],
					"operation": [
						"Get Text Broadcast Texts"
					]
				}
			}
		},
		{
			"displayName": "POST /texts/broadcasts/{id}/toggleRecipientsStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Toggle Text Broadcast Recipients Status"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a text broadcast",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Toggle Text Broadcast Recipients Status"
					]
				}
			}
		},
		{
			"displayName": "Enable",
			"name": "enable",
			"description": "Flag which indicate what to do with texts (true will enable texts in DISABLED status and vice versa)",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "enable",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Toggle Text Broadcast Recipients Status"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{}",
			"description": "A recipient of a campaign action. It can be a phone number, contact, or contact list with attributes added to an action, one of these values should be set",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Toggle Text Broadcast Recipients Status"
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
						"Texts"
					],
					"operation": [
						"Toggle Text Broadcast Recipients Status"
					]
				}
			}
		},
		{
			"displayName": "GET /texts/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Get Text"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a text",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Texts"
					],
					"operation": [
						"Get Text"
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
						"Texts"
					],
					"operation": [
						"Get Text"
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
						"Texts"
					],
					"operation": [
						"Get Text"
					]
				}
			}
		},
];
