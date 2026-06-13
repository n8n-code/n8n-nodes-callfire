import type { INodeProperties } from 'n8n-workflow';

export const mediaDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					]
				}
			},
			"options": [
				{
					"name": "Find Media",
					"value": "Find Media",
					"action": "Find media",
					"description": "Find media files created by user",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/media"
						}
					}
				},
				{
					"name": "Create Media",
					"value": "Create Media",
					"action": "Create media",
					"description": "Uploads media file to account, acceptable media formats: bmp, gif, jpg, m4a, mp3, mp4, png, wav",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/media"
						}
					}
				},
				{
					"name": "Get Media Data By Key",
					"value": "Get Media Data By Key",
					"action": "Download media by extension",
					"description": "Download a media file. Available types of files: bmp, gif, jpg, m4a, mp3, mp4, png, wav. Content type in response depends on 'extension' parameter, e.g. image/jpeg, image/png, audio/mp3, etc",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/media/public/{{$parameter[\"key\"]}}.{{$parameter[\"extension\"]}}"
						}
					}
				},
				{
					"name": "Get Media",
					"value": "Get Media",
					"action": "Get a specific media",
					"description": "Get media resource by id",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/media/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Media Data",
					"value": "Get Media Data",
					"action": "Download media by extension",
					"description": "Download a media file. Available types of files: bmp, gif, jpg, m4a, mp3, mp4, png, wav. Content type in response depends on 'extension' parameter, e.g. image/jpeg, image/png, audio/mp3, etc",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/media/{{$parameter[\"id\"]}}.{{$parameter[\"extension\"]}}"
						}
					}
				},
				{
					"name": "Get Media Data Binary",
					"value": "Get Media Data Binary",
					"action": "Download a MP3 media",
					"description": "Download a MP3 media, endpoint returns application/binary content-type",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/media/{{$parameter[\"id\"]}}/file"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /media",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					],
					"operation": [
						"Find Media"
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
						"Media"
					],
					"operation": [
						"Find Media"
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
						"Media"
					],
					"operation": [
						"Find Media"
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
						"Media"
					],
					"operation": [
						"Find Media"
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
						"Media"
					],
					"operation": [
						"Find Media"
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
						"Media"
					],
					"operation": [
						"Find Media"
					]
				}
			}
		},
		{
			"displayName": "POST /media",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					],
					"operation": [
						"Create Media"
					]
				}
			}
		},
		{
			"displayName": "POST /media<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					],
					"operation": [
						"Create Media"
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
						"Media"
					],
					"operation": [
						"Create Media"
					]
				}
			}
		},
		{
			"displayName": "GET /media/public/{key}.{extension}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					],
					"operation": [
						"Get Media Data By Key"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"required": true,
			"description": "A hash-key of a media resource",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					],
					"operation": [
						"Get Media Data By Key"
					]
				}
			}
		},
		{
			"displayName": "Extension",
			"name": "extension",
			"required": true,
			"description": "Media file type, available types: bmp, gif, jpg, m4a, mp3, mp4, png, wav",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					],
					"operation": [
						"Get Media Data By Key"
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
						"Media"
					],
					"operation": [
						"Get Media Data By Key"
					]
				}
			}
		},
		{
			"displayName": "GET /media/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					],
					"operation": [
						"Get Media"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a media resource",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					],
					"operation": [
						"Get Media"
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
						"Media"
					],
					"operation": [
						"Get Media"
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
						"Media"
					],
					"operation": [
						"Get Media"
					]
				}
			}
		},
		{
			"displayName": "GET /media/{id}.{extension}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					],
					"operation": [
						"Get Media Data"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a media resource",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					],
					"operation": [
						"Get Media Data"
					]
				}
			}
		},
		{
			"displayName": "Extension",
			"name": "extension",
			"required": true,
			"description": "Media file type. Available types: bmp, gif, jpg, m4a, mp3, mp4, png, wav",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					],
					"operation": [
						"Get Media Data"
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
						"Media"
					],
					"operation": [
						"Get Media Data"
					]
				}
			}
		},
		{
			"displayName": "GET /media/{id}/file",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					],
					"operation": [
						"Get Media Data Binary"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "An id of a media resource",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Media"
					],
					"operation": [
						"Get Media Data Binary"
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
						"Media"
					],
					"operation": [
						"Get Media Data Binary"
					]
				}
			}
		},
];
