import type { INodeProperties } from 'n8n-workflow';

export const campaignsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					]
				}
			},
			"options": [
				{
					"name": "Get Campaign Batch",
					"value": "Get Campaign Batch",
					"action": "Find a specific batch",
					"description": "Returns a single Batch instance for a given batch id. This API is useful for determining the state of a validating batch",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/campaigns/batches/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Campaign Batch",
					"value": "Update Campaign Batch",
					"action": "Update a batch",
					"description": "Updates a single Batch instance, currently batch can only be turned \"on/off\"",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/campaigns/batches/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Find Campaign Sounds",
					"value": "Find Campaign Sounds",
					"action": "Find sounds",
					"description": "To find all campaign sounds which were created by user. Returns all sounds available to be used in campaigns",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/campaigns/sounds"
						}
					}
				},
				{
					"name": "Post Call Campaign Sound",
					"value": "Post Call Campaign Sound",
					"action": "Add sound via call",
					"description": "Use this API to create a sound via a phone call. Provide the required phone number in the CallCreateSound object inside the request, and user will receive a call shortly after with instructions on how to record a sound over the phone.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/campaigns/sounds/calls"
						}
					}
				},
				{
					"name": "Post File Campaign Sound",
					"value": "Post File Campaign Sound",
					"action": "Add sound via file",
					"description": "Create a campaign sound file via a supplied .mp3 or .wav file",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/campaigns/sounds/files"
						}
					}
				},
				{
					"name": "Post TTS Campaign Sound",
					"value": "Post TTS Campaign Sound",
					"action": "Add sound via text-to-speech",
					"description": "Use this API to create a sound file via a supplied string of text. Add a text in the TextToSpeech.message field, and pick a voice in the TextToSpeech.voice field. Available voices are: MALE1, FEMALE1, FEMALE2, SPANISH1, FRENCHCANADIAN1",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/campaigns/sounds/tts"
						}
					}
				},
				{
					"name": "Delete Campaign Sound",
					"value": "Delete Campaign Sound",
					"action": "Delete a specific sound",
					"description": "Deletes a single campaign sound instance for a specific campaign sound id, this operation does not delete sound completely, it sets sound status to ARCHIVED which means that sound will no longer appear in 'find' operation results, but still accessible via 'get' operation",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/campaigns/sounds/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Campaign Sound",
					"value": "Get Campaign Sound",
					"action": "Find a specific sound",
					"description": "Returns a single CampaignSound instance for a given sound id in campaign. This is a meta data to the sounds. No audio data is returned from this API",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/campaigns/sounds/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Campaign Sound Data Mp 3",
					"value": "Get Campaign Sound Data Mp 3",
					"action": "Download a MP3 sound",
					"description": "Download the MP3 version of a hosted file. This is an audio data endpoint. Returns binary response of the 'audio/mpeg' content type",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/campaigns/sounds/{{$parameter[\"id\"]}}.mp3"
						}
					}
				},
				{
					"name": "Get Campaign Sound Data Wav",
					"value": "Get Campaign Sound Data Wav",
					"action": "Download a WAV sound",
					"description": "Download the WAV version of the hosted file. This is an audio data endpoint. Returns binary response of the 'audio/mpeg' content type",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/campaigns/sounds/{{$parameter[\"id\"]}}.wav"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /campaigns/batches/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Get Campaign Batch"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a batch",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Get Campaign Batch"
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
						"Campaigns"
					],
					"operation": [
						"Get Campaign Batch"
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
						"Campaigns"
					],
					"operation": [
						"Get Campaign Batch"
					]
				}
			}
		},
		{
			"displayName": "PUT /campaigns/batches/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Update Campaign Batch"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a batch to update",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Update Campaign Batch"
					]
				}
			}
		},
		{
			"displayName": "Broadcast ID",
			"name": "broadcastId",
			"type": "number",
			"default": 0,
			"description": "An id of broadcast which batch belongs to",
			"routing": {
				"send": {
					"property": "broadcastId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Update Campaign Batch"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "number",
			"default": 0,
			"description": "A date and time when batch was created, formatted in unix time milliseconds. Example: 1473781817000 for Sat, 05 Jan 1985 14:03:37 GMT",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Update Campaign Batch"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"type": "boolean",
			"default": true,
			"description": "An enabled batch. If batch is disabled its contacts remain undialed/untexted",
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
						"Campaigns"
					],
					"operation": [
						"Update Campaign Batch"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"description": "A id of a batch",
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
						"Campaigns"
					],
					"operation": [
						"Update Campaign Batch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "A batch name",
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
						"Campaigns"
					],
					"operation": [
						"Update Campaign Batch"
					]
				}
			}
		},
		{
			"displayName": "Remaining",
			"name": "remaining",
			"type": "number",
			"default": 0,
			"description": "A number of contacts remaining undialed/untexted",
			"routing": {
				"send": {
					"property": "remaining",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Update Campaign Batch"
					]
				}
			}
		},
		{
			"displayName": "Size",
			"name": "size",
			"type": "number",
			"default": 0,
			"description": "A total number of contacts in batch",
			"routing": {
				"send": {
					"property": "size",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Update Campaign Batch"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "NEW",
			"description": "A status of batch (NEW, VALIDATING, ERRORS, SOURCE_ERROR, ACTIVE). NEW - batch is queued for validation; VALIDATING - batch is currently validating; ERRORS - batch is processed, some validation errors occurred; SOURCE_ERROR - if contact source is contact list in CallFire system and it has an error; ACTIVE - batch is processed and ready",
			"options": [
				{
					"name": "NEW",
					"value": "NEW"
				},
				{
					"name": "VALIDATING",
					"value": "VALIDATING"
				},
				{
					"name": "ERRORS",
					"value": "ERRORS"
				},
				{
					"name": "SOURCE ERROR",
					"value": "SOURCE_ERROR"
				},
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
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
						"Campaigns"
					],
					"operation": [
						"Update Campaign Batch"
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
						"Campaigns"
					],
					"operation": [
						"Update Campaign Batch"
					]
				}
			}
		},
		{
			"displayName": "GET /campaigns/sounds",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Find Campaign Sounds"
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
						"Campaigns"
					],
					"operation": [
						"Find Campaign Sounds"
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
						"Campaigns"
					],
					"operation": [
						"Find Campaign Sounds"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "value to filter file names again; this value is used to check if the filename contains the filter value.",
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
						"Campaigns"
					],
					"operation": [
						"Find Campaign Sounds"
					]
				}
			}
		},
		{
			"displayName": "Include Archived",
			"name": "includeArchived",
			"description": "Includes ARCHIVED sounds for \"true\" value",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "includeArchived",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Find Campaign Sounds"
					]
				}
			}
		},
		{
			"displayName": "Include Pending",
			"name": "includePending",
			"description": "Includes UPLOAD/RECORDING sounds for \"true\" value",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "includePending",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Find Campaign Sounds"
					]
				}
			}
		},
		{
			"displayName": "Include Scrubbed",
			"name": "includeScrubbed",
			"description": "Includes SCRUBBED sounds for \"true\" value",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "includeScrubbed",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Find Campaign Sounds"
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
						"Campaigns"
					],
					"operation": [
						"Find Campaign Sounds"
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
						"Campaigns"
					],
					"operation": [
						"Find Campaign Sounds"
					]
				}
			}
		},
		{
			"displayName": "POST /campaigns/sounds/calls",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Post Call Campaign Sound"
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
						"Campaigns"
					],
					"operation": [
						"Post Call Campaign Sound"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Name of a sound to create",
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
						"Campaigns"
					],
					"operation": [
						"Post Call Campaign Sound"
					]
				}
			}
		},
		{
			"displayName": "To Number",
			"name": "toNumber",
			"type": "string",
			"default": "",
			"description": "Phone number in E.164 11-digit format to call to record a sound.  Example: 12132000384",
			"routing": {
				"send": {
					"property": "toNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Post Call Campaign Sound"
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
						"Campaigns"
					],
					"operation": [
						"Post Call Campaign Sound"
					]
				}
			}
		},
		{
			"displayName": "POST /campaigns/sounds/files",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Post File Campaign Sound"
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
						"Campaigns"
					],
					"operation": [
						"Post File Campaign Sound"
					]
				}
			}
		},
		{
			"displayName": "POST /campaigns/sounds/files<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Post File Campaign Sound"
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
						"Campaigns"
					],
					"operation": [
						"Post File Campaign Sound"
					]
				}
			}
		},
		{
			"displayName": "POST /campaigns/sounds/tts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Post TTS Campaign Sound"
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
						"Campaigns"
					],
					"operation": [
						"Post TTS Campaign Sound"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "message",
			"type": "string",
			"default": "",
			"description": "A text to be turned into sound",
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
						"Campaigns"
					],
					"operation": [
						"Post TTS Campaign Sound"
					]
				}
			}
		},
		{
			"displayName": "Voice",
			"name": "voice",
			"type": "options",
			"default": "MALE1",
			"description": "A voice to be used. Available values: MALE1, FEMALE1 , FEMALE2, SPANISH1, FRENCHCANADIAN1",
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
					"property": "voice",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Post TTS Campaign Sound"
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
						"Campaigns"
					],
					"operation": [
						"Post TTS Campaign Sound"
					]
				}
			}
		},
		{
			"displayName": "DELETE /campaigns/sounds/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Delete Campaign Sound"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a campaign sound",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Delete Campaign Sound"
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
						"Campaigns"
					],
					"operation": [
						"Delete Campaign Sound"
					]
				}
			}
		},
		{
			"displayName": "GET /campaigns/sounds/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Get Campaign Sound"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a sound campaign",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Get Campaign Sound"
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
						"Campaigns"
					],
					"operation": [
						"Get Campaign Sound"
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
						"Campaigns"
					],
					"operation": [
						"Get Campaign Sound"
					]
				}
			}
		},
		{
			"displayName": "GET /campaigns/sounds/{id}.mp3",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Get Campaign Sound Data Mp 3"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a campaign sound",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Get Campaign Sound Data Mp 3"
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
						"Campaigns"
					],
					"operation": [
						"Get Campaign Sound Data Mp 3"
					]
				}
			}
		},
		{
			"displayName": "GET /campaigns/sounds/{id}.wav",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Get Campaign Sound Data Wav"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a campaign sound",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Campaigns"
					],
					"operation": [
						"Get Campaign Sound Data Wav"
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
						"Campaigns"
					],
					"operation": [
						"Get Campaign Sound Data Wav"
					]
				}
			}
		},
];
