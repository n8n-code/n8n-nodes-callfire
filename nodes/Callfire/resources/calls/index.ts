import type { INodeProperties } from 'n8n-workflow';

export const callsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					]
				}
			},
			"options": [
				{
					"name": "Find Calls",
					"value": "Find Calls",
					"action": "Find calls",
					"description": "To search for all calls sent or received by the user. Use \"id=0\" for the campaignId parameter to query for all calls sent through the POST /calls API. See [call states and results](https://developers.callfire.com/results-responses-errors.html)",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/calls"
						}
					}
				},
				{
					"name": "Send Calls",
					"value": "Send Calls",
					"action": "Send calls",
					"description": "Use the /calls API to send individual calls quickly. A verified Caller ID and sufficient credits are required to make a call. CallRecipient represents a single recipient identified by phone number or contact id in CallFire system. You can attach user-defined attributes to a Call action via CallRecipient.attributes property, attributes are available in Call action response",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/calls"
						}
					}
				},
				{
					"name": "Find Call Broadcasts",
					"value": "Find Call Broadcasts",
					"action": "Find call broadcasts",
					"description": "Searches for all voice broadcasts created by user. Can query on label, name, and the current running status of the campaign. Returns a paged list of voice broadcasts",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/calls/broadcasts"
						}
					}
				},
				{
					"name": "Create Call Broadcast",
					"value": "Create Call Broadcast",
					"action": "Create a call broadcast",
					"description": "Creates a call broadcast campaign using the Call Broadcast API. Send a CallBroadcast in the message body to add details in a voice broadcast campaign. The campaign can be created without contacts and bare minimum configuration, but contacts will have to be added further on to use the campaign",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/calls/broadcasts"
						}
					}
				},
				{
					"name": "Get Call Broadcast",
					"value": "Get Call Broadcast",
					"action": "Find a specific call broadcast",
					"description": "Returns a single CallBroadcast instance for a given call broadcast campaign id",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/calls/broadcasts/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Call Broadcast",
					"value": "Update Call Broadcast",
					"action": "Update a call broadcast",
					"description": "This operation lets the user modify the configuration of a voice broadcast campaign after call broadcast campaign is created. See CallBroadcast for more information on what can/can't be updated on this API",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/calls/broadcasts/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Archive Voice Broadcast",
					"value": "Archive Voice Broadcast",
					"action": "Archive voice broadcast",
					"description": "Archives a voice broadcast (voice broadcast will be hidden in search results)",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/calls/broadcasts/{{$parameter[\"id\"]}}/archive"
						}
					}
				},
				{
					"name": "Get Call Broadcast Batches",
					"value": "Get Call Broadcast Batches",
					"action": "Find batches in a call broadcast",
					"description": "This endpoint will enable the user to page through all of the batches for a particular voice broadcast campaign",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/calls/broadcasts/{{$parameter[\"id\"]}}/batches"
						}
					}
				},
				{
					"name": "Add Call Broadcast Batch",
					"value": "Add Call Broadcast Batch",
					"action": "Add batches to a call broadcast",
					"description": "The 'add batch' API allows user to add additional batches to an already created voice broadcast campaign. The added batch will go through the CallFire validation process, unlike in the recipients version of this API. That is why you can use the scrubDuplicates flag to remove duplicates from your batch. Batches may be added as a contact list id, a list of contact ids, or a list of numbers",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/calls/broadcasts/{{$parameter[\"id\"]}}/batches"
						}
					}
				},
				{
					"name": "Get Call Broadcast Calls",
					"value": "Get Call Broadcast Calls",
					"action": "Find calls in a call broadcast",
					"description": "This endpoint will enable the user to page through all calls for a particular call broadcast campaign",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/calls/broadcasts/{{$parameter[\"id\"]}}/calls"
						}
					}
				},
				{
					"name": "Add Call Broadcast Recipients",
					"value": "Add Call Broadcast Recipients",
					"action": "Add recipients to a call broadcast",
					"description": "Use this API to add the recipients to an existing voice broadcast. Post a list of Recipient objects to be added to the voice broadcast campaign. These contacts will not go through validation process, and will be acted upon as they are added. Recipients may be added as a list of contact ids, or list of numbers",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/calls/broadcasts/{{$parameter[\"id\"]}}/recipients"
						}
					}
				},
				{
					"name": "Start Voice Broadcast",
					"value": "Start Voice Broadcast",
					"action": "Start voice broadcast",
					"description": "Start a voice broadcast",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/calls/broadcasts/{{$parameter[\"id\"]}}/start"
						}
					}
				},
				{
					"name": "Get Call Broadcast Stats",
					"value": "Get Call Broadcast Stats",
					"action": "Get statistics on call broadcast",
					"description": "Returns broadcast statistics like total number of sent/received actions, total cost, number of remaining outbound actions, error count, etc",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/calls/broadcasts/{{$parameter[\"id\"]}}/stats"
						}
					}
				},
				{
					"name": "Stop Voice Broadcast",
					"value": "Stop Voice Broadcast",
					"action": "Stop voice broadcast",
					"description": "Stop a voice broadcast",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/calls/broadcasts/{{$parameter[\"id\"]}}/stop"
						}
					}
				},
				{
					"name": "Toggle Call Broadcast Recipients Status",
					"value": "Toggle Call Broadcast Recipients Status",
					"action": "Disable/enable undialed recipients in broadcast",
					"description": "This operation lets the user to disable/enable undialed recipients in created broadcast",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/calls/broadcasts/{{$parameter[\"id\"]}}/toggleRecipientsStatus"
						}
					}
				},
				{
					"name": "Get Call Recording",
					"value": "Get Call Recording",
					"action": "Get call recording by id",
					"description": "Returns metadata of recording of a particular call. Metadata contains a link to a MP3 recording",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/calls/recordings/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Call Recording Mp 3",
					"value": "Get Call Recording Mp 3",
					"action": "Get call recording in mp3 format",
					"description": "Returns an MP3 recording of particular call, response contains binary data, content type is 'audio/mpeg'",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/calls/recordings/{{$parameter[\"id\"]}}.mp3"
						}
					}
				},
				{
					"name": "Get Call",
					"value": "Get Call",
					"action": "Find a specific call",
					"description": "Returns a single Call instance for a given call id.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/calls/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Call Recordings",
					"value": "Get Call Recordings",
					"action": "Get call recordings for a call",
					"description": "Returns a list of recordings metadata of particular call. Metadata contains link to a MP3 recording",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/calls/{{$parameter[\"id\"]}}/recordings"
						}
					}
				},
				{
					"name": "Get Call Recording By Name",
					"value": "Get Call Recording By Name",
					"action": "Get call recording by name",
					"description": "Returns recording metadata of particular call. Metadata contains link to a MP3 recording",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/calls/{{$parameter[\"id\"]}}/recordings/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Get Call Recording Mp 3 By Name",
					"value": "Get Call Recording Mp 3 By Name",
					"action": "Get call mp3 recording by name",
					"description": "Returns a MP3 recording of a particular call, response contains binary data, content type is 'audio/mpeg'",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/calls/{{$parameter[\"id\"]}}/recordings/{{$parameter[\"name\"]}}.mp3"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /calls",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Find Calls"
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
						"Calls"
					],
					"operation": [
						"Find Calls"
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
						"Calls"
					],
					"operation": [
						"Find Calls"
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
						"Calls"
					],
					"operation": [
						"Find Calls"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "Lists the Call ids to search for. If calls ids are specified then other query parameters can be ignored",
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
						"Calls"
					],
					"operation": [
						"Find Calls"
					]
				}
			}
		},
		{
			"displayName": "Campaign ID",
			"name": "campaignId",
			"description": "An id of a campaign, queries for calls included to a particular campaign. Specify null for all campaigns and 0 for default campaign",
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
						"Calls"
					],
					"operation": [
						"Find Calls"
					]
				}
			}
		},
		{
			"displayName": "Batch ID",
			"name": "batchId",
			"description": "An id of a contact batch, queries for calls of a particular contact batch",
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
						"Calls"
					],
					"operation": [
						"Find Calls"
					]
				}
			}
		},
		{
			"displayName": "From Number",
			"name": "fromNumber",
			"description": "Phone number in E.164 format (11-digit) that call was from. Example: 12132000384",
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
						"Calls"
					],
					"operation": [
						"Find Calls"
					]
				}
			}
		},
		{
			"displayName": "To Number",
			"name": "toNumber",
			"description": "Phone number in E.164 format (11-digit) that call was sent to. Example: 12132000384",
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
						"Calls"
					],
					"operation": [
						"Find Calls"
					]
				}
			}
		},
		{
			"displayName": "Label",
			"name": "label",
			"description": "A label for a specific call",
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
						"Calls"
					],
					"operation": [
						"Find Calls"
					]
				}
			}
		},
		{
			"displayName": "States",
			"name": "states",
			"description": "Searches for all calls which correspond to statuses listed in a comma separated string. Available values: READY, SELECTED, CALLBACK, FINISHED, DISABLED, DNC, DUP, INVALID, TIMEOUT, PERIOD_LIMIT. See [call states and results](https://developers.callfire.com/results-responses-errors.html)",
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
						"Calls"
					],
					"operation": [
						"Find Calls"
					]
				}
			}
		},
		{
			"displayName": "Results",
			"name": "results",
			"description": "Searches for all calls with statuses listed in a comma separated string. Available values: SENT, RECEIVED, DNT, TOO_BIG, INTERNAL_ERROR, CARRIER_ERROR, CARRIER_TEMP_ERROR, UNDIALED. See [call states and results](https://developers.callfire.com/results-responses-errors.html)",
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
						"Calls"
					],
					"operation": [
						"Find Calls"
					]
				}
			}
		},
		{
			"displayName": "Inbound",
			"name": "inbound",
			"description": "Filters inbound calls for \"true\" value and outbound calls for \"false\" value",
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
						"Calls"
					],
					"operation": [
						"Find Calls"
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
						"Calls"
					],
					"operation": [
						"Find Calls"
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
						"Calls"
					],
					"operation": [
						"Find Calls"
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
						"Calls"
					],
					"operation": [
						"Find Calls"
					]
				}
			}
		},
		{
			"displayName": "POST /calls",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Send Calls"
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
						"Calls"
					],
					"operation": [
						"Send Calls"
					]
				}
			}
		},
		{
			"displayName": "Campaign ID",
			"name": "campaignId",
			"description": "Specifies a campaignId to send calls quickly on a previously created campaign",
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
						"Calls"
					],
					"operation": [
						"Send Calls"
					]
				}
			}
		},
		{
			"displayName": "Default Live Message",
			"name": "defaultLiveMessage",
			"description": "Text to be turned into a sound, this text will be played when the phone is answered. Parameter can be overridden for any particular CallRecipient",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "defaultLiveMessage",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Send Calls"
					]
				}
			}
		},
		{
			"displayName": "Default Machine Message",
			"name": "defaultMachineMessage",
			"description": "Text to be turned into a sound, this text will be played when answering machine is detected. Parameter can be overridden for any particular CallRecipient",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "defaultMachineMessage",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Send Calls"
					]
				}
			}
		},
		{
			"displayName": "Default Live Message Sound ID",
			"name": "defaultLiveMessageSoundId",
			"description": "Id of sound file to play if phone is answered. Parameter can be overridden for any particular CallRecipient",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "defaultLiveMessageSoundId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Send Calls"
					]
				}
			}
		},
		{
			"displayName": "Default Machine Message Sound ID",
			"name": "defaultMachineMessageSoundId",
			"description": "An id of a sound file to play if answering machine is detected. Parameter can be overridden for any particular CallRecipient",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "defaultMachineMessageSoundId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Send Calls"
					]
				}
			}
		},
		{
			"displayName": "Default Voice",
			"name": "defaultVoice",
			"description": "The voice set by default for all text-to-speech messages defined in CallRecipient objects or as default *Message properties",
			"default": "MALE1",
			"type": "options",
			"options": [
				{
					"name": "MALE 1",
					"value": "MALE1"
				},
				{
					"name": "FEMALE 1",
					"value": "FEMALE1"
				},
				{
					"name": "FEMALE 2",
					"value": "FEMALE2"
				},
				{
					"name": "SPANISH 1",
					"value": "SPANISH1"
				},
				{
					"name": "FRENCHCANADIAN 1",
					"value": "FRENCHCANADIAN1"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "defaultVoice",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Send Calls"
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
						"Calls"
					],
					"operation": [
						"Send Calls"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{}",
			"description": "Recipient of a campaign action. Can be a phone number, contact, or contact list with attributes added to action. It is required to specify one of this values",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Send Calls"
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
						"Calls"
					],
					"operation": [
						"Send Calls"
					]
				}
			}
		},
		{
			"displayName": "GET /calls/broadcasts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Find Call Broadcasts"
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
						"Calls"
					],
					"operation": [
						"Find Call Broadcasts"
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
						"Calls"
					],
					"operation": [
						"Find Call Broadcasts"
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
						"Calls"
					],
					"operation": [
						"Find Call Broadcasts"
					]
				}
			}
		},
		{
			"displayName": "Label",
			"name": "label",
			"description": "A label of a voice broadcast",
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
						"Calls"
					],
					"operation": [
						"Find Call Broadcasts"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "A name of voice broadcast",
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
						"Calls"
					],
					"operation": [
						"Find Call Broadcasts"
					]
				}
			}
		},
		{
			"displayName": "Running",
			"name": "running",
			"description": "Specify whether the campaigns should be running or not",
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
						"Calls"
					],
					"operation": [
						"Find Call Broadcasts"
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
						"Calls"
					],
					"operation": [
						"Find Call Broadcasts"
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
						"Calls"
					],
					"operation": [
						"Find Call Broadcasts"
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
						"Calls"
					],
					"operation": [
						"Find Call Broadcasts"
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
						"Calls"
					],
					"operation": [
						"Find Call Broadcasts"
					]
				}
			}
		},
		{
			"displayName": "POST /calls/broadcasts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Create Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"description": "Specify whether to immediately start this campaign (not required)",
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
						"Calls"
					],
					"operation": [
						"Create Call Broadcast"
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
						"Calls"
					],
					"operation": [
						"Create Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Answering Machine Config",
			"name": "answeringMachineConfig",
			"type": "options",
			"default": "AM_ONLY",
			"description": "Specifies which action should be taken if answering machine was detected, default value: AM_AND_LIVE. Available values: AM_ONLY - run AMD (Answering Machine Detection), hang up if LA (Live Answer); AM_AND_LIVE - run AMD, play separate live vs. machine sound; LIVE_WITH_AMD, run AMD, hang up if machine answers; LIVE_IMMEDIATE - no AMD, play live sound immediately",
			"options": [
				{
					"name": "AM ONLY",
					"value": "AM_ONLY"
				},
				{
					"name": "AM AND LIVE",
					"value": "AM_AND_LIVE"
				},
				{
					"name": "LIVE WITH AMD",
					"value": "LIVE_WITH_AMD"
				},
				{
					"name": "LIVE IMMEDIATE",
					"value": "LIVE_IMMEDIATE"
				}
			],
			"routing": {
				"send": {
					"property": "answeringMachineConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Create Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Dialplan XML",
			"name": "dialplanXml",
			"type": "string",
			"default": "",
			"description": "IVR xml is a document which describes the dialplan to setup the IVR broadcast",
			"routing": {
				"send": {
					"property": "dialplanXml",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Create Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "From Number",
			"name": "fromNumber",
			"type": "string",
			"default": "",
			"description": "Phone number in E.164 format (11-digit) or short code for text. Example: 12132000384, 67076",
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
						"Calls"
					],
					"operation": [
						"Create Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"description": "A unique id of broadcast (readonly)",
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
						"Calls"
					],
					"operation": [
						"Create Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Labels of a broadcast",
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
						"Calls"
					],
					"operation": [
						"Create Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Last Modified",
			"name": "lastModified",
			"type": "number",
			"default": 0,
			"description": "The time when a given resource was updated, formatted in unix time milliseconds (read only). Example: 1473781817000 for Sat, 05 Jan 1985 14:03:37 GMT ",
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
						"Calls"
					],
					"operation": [
						"Create Call Broadcast"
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
						"Calls"
					],
					"operation": [
						"Create Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Max Active",
			"name": "maxActive",
			"type": "number",
			"default": 0,
			"description": "Sets a maximum number of calls to be dialed by CallFire at once",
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
						"Calls"
					],
					"operation": [
						"Create Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Max Active Transfers",
			"name": "maxActiveTransfers",
			"type": "number",
			"default": 0,
			"description": "A maximum number of active transfers",
			"routing": {
				"send": {
					"property": "maxActiveTransfers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Create Call Broadcast"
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
						"Calls"
					],
					"operation": [
						"Create Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Recipients",
			"name": "recipients",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Recipients of a call broadcast, can be either existing contacts or a new ones",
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
						"Calls"
					],
					"operation": [
						"Create Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Resume Next Day",
			"name": "resumeNextDay",
			"type": "boolean",
			"default": true,
			"description": "If true resumes the unfinished campaign to the next day",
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
						"Calls"
					],
					"operation": [
						"Create Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Retry Config",
			"name": "retryConfig",
			"type": "json",
			"default": "{\n  \"retryPhoneTypes\": [\n    null\n  ],\n  \"retryResults\": [\n    null\n  ]\n}",
			"description": "Retry configuration will help you to resend a call or text if it was not delivered first time",
			"routing": {
				"send": {
					"property": "retryConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Create Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Schedules",
			"name": "schedules",
			"type": "json",
			"default": "[\n  {\n    \"daysOfWeek\": [\n      null\n    ],\n    \"startDate\": {},\n    \"startTimeOfDay\": {},\n    \"stopDate\": {},\n    \"stopTimeOfDay\": {}\n  }\n]",
			"description": "A list of schedule objects which specifies a range of time when broadcast should be started and stopped. Supports the scheduling per day of week",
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
						"Calls"
					],
					"operation": [
						"Create Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Sounds",
			"name": "sounds",
			"type": "json",
			"default": "{}",
			"description": "A set of sounds assigned to a voice broadcast to play according to an answering machine configuration. You can add the existing sounds from the account's sound library or to provide a text which will be converted into a speech. There are four sound options available for a Voice Broadcast campaign",
			"routing": {
				"send": {
					"property": "sounds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Create Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "TEST",
			"description": "A status of a broadcast (read only). SETUP - campaign isn't configured yet; START_PENDING - waiting for contact batch population; RUNNING - campaign is running; STOPPED - campaign is stopped; FINISHED - campaign is finished; ARCHIVED - campaign was archived",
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
						"Calls"
					],
					"operation": [
						"Create Call Broadcast"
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
						"Calls"
					],
					"operation": [
						"Create Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "GET /calls/broadcasts/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a CallBroadcast",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call Broadcast"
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
						"Calls"
					],
					"operation": [
						"Get Call Broadcast"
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
						"Calls"
					],
					"operation": [
						"Get Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "PUT /calls/broadcasts/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Update Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a voice broadcast",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Update Call Broadcast"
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
						"Calls"
					],
					"operation": [
						"Update Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Answering Machine Config",
			"name": "answeringMachineConfig",
			"type": "options",
			"default": "AM_ONLY",
			"description": "Specifies which action should be taken if answering machine was detected, default value: AM_AND_LIVE. Available values: AM_ONLY - run AMD (Answering Machine Detection), hang up if LA (Live Answer); AM_AND_LIVE - run AMD, play separate live vs. machine sound; LIVE_WITH_AMD, run AMD, hang up if machine answers; LIVE_IMMEDIATE - no AMD, play live sound immediately",
			"options": [
				{
					"name": "AM ONLY",
					"value": "AM_ONLY"
				},
				{
					"name": "AM AND LIVE",
					"value": "AM_AND_LIVE"
				},
				{
					"name": "LIVE WITH AMD",
					"value": "LIVE_WITH_AMD"
				},
				{
					"name": "LIVE IMMEDIATE",
					"value": "LIVE_IMMEDIATE"
				}
			],
			"routing": {
				"send": {
					"property": "answeringMachineConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Update Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Dialplan XML",
			"name": "dialplanXml",
			"type": "string",
			"default": "",
			"description": "IVR xml is a document which describes the dialplan to setup the IVR broadcast",
			"routing": {
				"send": {
					"property": "dialplanXml",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Update Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "From Number",
			"name": "fromNumber",
			"type": "string",
			"default": "",
			"description": "Phone number in E.164 format (11-digit) or short code for text. Example: 12132000384, 67076",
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
						"Calls"
					],
					"operation": [
						"Update Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"description": "A unique id of broadcast (readonly)",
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
						"Calls"
					],
					"operation": [
						"Update Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Labels of a broadcast",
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
						"Calls"
					],
					"operation": [
						"Update Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Last Modified",
			"name": "lastModified",
			"type": "number",
			"default": 0,
			"description": "The time when a given resource was updated, formatted in unix time milliseconds (read only). Example: 1473781817000 for Sat, 05 Jan 1985 14:03:37 GMT ",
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
						"Calls"
					],
					"operation": [
						"Update Call Broadcast"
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
						"Calls"
					],
					"operation": [
						"Update Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Max Active",
			"name": "maxActive",
			"type": "number",
			"default": 0,
			"description": "Sets a maximum number of calls to be dialed by CallFire at once",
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
						"Calls"
					],
					"operation": [
						"Update Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Max Active Transfers",
			"name": "maxActiveTransfers",
			"type": "number",
			"default": 0,
			"description": "A maximum number of active transfers",
			"routing": {
				"send": {
					"property": "maxActiveTransfers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Update Call Broadcast"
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
						"Calls"
					],
					"operation": [
						"Update Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Recipients",
			"name": "recipients",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Recipients of a call broadcast, can be either existing contacts or a new ones",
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
						"Calls"
					],
					"operation": [
						"Update Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Resume Next Day",
			"name": "resumeNextDay",
			"type": "boolean",
			"default": true,
			"description": "If true resumes the unfinished campaign to the next day",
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
						"Calls"
					],
					"operation": [
						"Update Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Retry Config",
			"name": "retryConfig",
			"type": "json",
			"default": "{\n  \"retryPhoneTypes\": [\n    null\n  ],\n  \"retryResults\": [\n    null\n  ]\n}",
			"description": "Retry configuration will help you to resend a call or text if it was not delivered first time",
			"routing": {
				"send": {
					"property": "retryConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Update Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Schedules",
			"name": "schedules",
			"type": "json",
			"default": "[\n  {\n    \"daysOfWeek\": [\n      null\n    ],\n    \"startDate\": {},\n    \"startTimeOfDay\": {},\n    \"stopDate\": {},\n    \"stopTimeOfDay\": {}\n  }\n]",
			"description": "A list of schedule objects which specifies a range of time when broadcast should be started and stopped. Supports the scheduling per day of week",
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
						"Calls"
					],
					"operation": [
						"Update Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Sounds",
			"name": "sounds",
			"type": "json",
			"default": "{}",
			"description": "A set of sounds assigned to a voice broadcast to play according to an answering machine configuration. You can add the existing sounds from the account's sound library or to provide a text which will be converted into a speech. There are four sound options available for a Voice Broadcast campaign",
			"routing": {
				"send": {
					"property": "sounds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Update Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "TEST",
			"description": "A status of a broadcast (read only). SETUP - campaign isn't configured yet; START_PENDING - waiting for contact batch population; RUNNING - campaign is running; STOPPED - campaign is stopped; FINISHED - campaign is finished; ARCHIVED - campaign was archived",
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
						"Calls"
					],
					"operation": [
						"Update Call Broadcast"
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
						"Calls"
					],
					"operation": [
						"Update Call Broadcast"
					]
				}
			}
		},
		{
			"displayName": "POST /calls/broadcasts/{id}/archive",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Archive Voice Broadcast"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a voice broadcast to archive",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Archive Voice Broadcast"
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
						"Calls"
					],
					"operation": [
						"Archive Voice Broadcast"
					]
				}
			}
		},
		{
			"displayName": "GET /calls/broadcasts/{id}/batches",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call Broadcast Batches"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a call broadcast",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call Broadcast Batches"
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
						"Calls"
					],
					"operation": [
						"Get Call Broadcast Batches"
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
						"Calls"
					],
					"operation": [
						"Get Call Broadcast Batches"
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
						"Calls"
					],
					"operation": [
						"Get Call Broadcast Batches"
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
						"Calls"
					],
					"operation": [
						"Get Call Broadcast Batches"
					]
				}
			}
		},
		{
			"displayName": "POST /calls/broadcasts/{id}/batches",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Add Call Broadcast Batch"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a call broadcast",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Add Call Broadcast Batch"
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
						"Calls"
					],
					"operation": [
						"Add Call Broadcast Batch"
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
						"Calls"
					],
					"operation": [
						"Add Call Broadcast Batch"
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
						"Calls"
					],
					"operation": [
						"Add Call Broadcast Batch"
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
						"Calls"
					],
					"operation": [
						"Add Call Broadcast Batch"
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
						"Calls"
					],
					"operation": [
						"Add Call Broadcast Batch"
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
						"Calls"
					],
					"operation": [
						"Add Call Broadcast Batch"
					]
				}
			}
		},
		{
			"displayName": "GET /calls/broadcasts/{id}/calls",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call Broadcast Calls"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An Id of a call broadcast",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call Broadcast Calls"
					]
				}
			}
		},
		{
			"displayName": "Batch ID",
			"name": "batchId",
			"description": "An id of a particular batch associated with broadcast",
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
						"Calls"
					],
					"operation": [
						"Get Call Broadcast Calls"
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
						"Calls"
					],
					"operation": [
						"Get Call Broadcast Calls"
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
						"Calls"
					],
					"operation": [
						"Get Call Broadcast Calls"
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
						"Calls"
					],
					"operation": [
						"Get Call Broadcast Calls"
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
						"Calls"
					],
					"operation": [
						"Get Call Broadcast Calls"
					]
				}
			}
		},
		{
			"displayName": "POST /calls/broadcasts/{id}/recipients",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Add Call Broadcast Recipients"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a call broadcast",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Add Call Broadcast Recipients"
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
						"Calls"
					],
					"operation": [
						"Add Call Broadcast Recipients"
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
						"Calls"
					],
					"operation": [
						"Add Call Broadcast Recipients"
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
						"Calls"
					],
					"operation": [
						"Add Call Broadcast Recipients"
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
						"Calls"
					],
					"operation": [
						"Add Call Broadcast Recipients"
					]
				}
			}
		},
		{
			"displayName": "POST /calls/broadcasts/{id}/start",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Start Voice Broadcast"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of voice broadcast to start",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Start Voice Broadcast"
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
						"Calls"
					],
					"operation": [
						"Start Voice Broadcast"
					]
				}
			}
		},
		{
			"displayName": "GET /calls/broadcasts/{id}/stats",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call Broadcast Stats"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a call broadcast",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call Broadcast Stats"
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
						"Calls"
					],
					"operation": [
						"Get Call Broadcast Stats"
					]
				}
			}
		},
		{
			"displayName": "Begin",
			"name": "begin",
			"description": "Start of the search time interval, formatted in unix time milliseconds. Example: 1473781817000 for Sat, 05 Jan 1985 14:03:37 GMT",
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
						"Calls"
					],
					"operation": [
						"Get Call Broadcast Stats"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "End of the search time interval, formatted in unix time milliseconds. Example: 1473781817000 for Sat, 05 Jan 1985 14:03:37 GMT",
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
						"Calls"
					],
					"operation": [
						"Get Call Broadcast Stats"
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
						"Calls"
					],
					"operation": [
						"Get Call Broadcast Stats"
					]
				}
			}
		},
		{
			"displayName": "POST /calls/broadcasts/{id}/stop",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Stop Voice Broadcast"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of voice broadcast to stop",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Stop Voice Broadcast"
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
						"Calls"
					],
					"operation": [
						"Stop Voice Broadcast"
					]
				}
			}
		},
		{
			"displayName": "POST /calls/broadcasts/{id}/toggleRecipientsStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Toggle Call Broadcast Recipients Status"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a voice broadcast",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Toggle Call Broadcast Recipients Status"
					]
				}
			}
		},
		{
			"displayName": "Enable",
			"name": "enable",
			"description": "Flag which indicate what to do with calls (true will enable call in DISABLED status and vice versa)",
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
						"Calls"
					],
					"operation": [
						"Toggle Call Broadcast Recipients Status"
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
						"Calls"
					],
					"operation": [
						"Toggle Call Broadcast Recipients Status"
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
						"Calls"
					],
					"operation": [
						"Toggle Call Broadcast Recipients Status"
					]
				}
			}
		},
		{
			"displayName": "GET /calls/recordings/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call Recording"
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
						"Calls"
					],
					"operation": [
						"Get Call Recording"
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
						"Calls"
					],
					"operation": [
						"Get Call Recording"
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
						"Calls"
					],
					"operation": [
						"Get Call Recording"
					]
				}
			}
		},
		{
			"displayName": "GET /calls/recordings/{id}.mp3",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call Recording Mp 3"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a call",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call Recording Mp 3"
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
						"Calls"
					],
					"operation": [
						"Get Call Recording Mp 3"
					]
				}
			}
		},
		{
			"displayName": "GET /calls/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a call",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call"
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
						"Calls"
					],
					"operation": [
						"Get Call"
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
						"Calls"
					],
					"operation": [
						"Get Call"
					]
				}
			}
		},
		{
			"displayName": "GET /calls/{id}/recordings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call Recordings"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a call",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call Recordings"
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
						"Calls"
					],
					"operation": [
						"Get Call Recordings"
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
						"Calls"
					],
					"operation": [
						"Get Call Recordings"
					]
				}
			}
		},
		{
			"displayName": "GET /calls/{id}/recordings/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call Recording By Name"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a call",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call Recording By Name"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "A name of a recording",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call Recording By Name"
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
						"Calls"
					],
					"operation": [
						"Get Call Recording By Name"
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
						"Calls"
					],
					"operation": [
						"Get Call Recording By Name"
					]
				}
			}
		},
		{
			"displayName": "GET /calls/{id}/recordings/{name}.mp3",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call Recording Mp 3 By Name"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a call",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call Recording Mp 3 By Name"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "A name of a recording",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call Recording Mp 3 By Name"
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
						"Calls"
					],
					"operation": [
						"Get Call Recording Mp 3 By Name"
					]
				}
			}
		},
];
