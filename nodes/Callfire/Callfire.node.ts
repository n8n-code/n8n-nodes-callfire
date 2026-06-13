import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { callsDescription } from './resources/calls';
import { campaignsDescription } from './resources/campaigns';
import { contactsDescription } from './resources/contacts';
import { keywordsDescription } from './resources/keywords';
import { meDescription } from './resources/me';
import { mediaDescription } from './resources/media';
import { numbersDescription } from './resources/numbers';
import { ordersDescription } from './resources/orders';
import { reportsDescription } from './resources/reports';
import { textsDescription } from './resources/texts';
import { webhooksDescription } from './resources/webhooks';

export class Callfire implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Callfire',
                name: 'N8nDevCallfire',
                icon: { light: 'file:./callfire.png', dark: 'file:./callfire.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'CallFire',
                defaults: { name: 'Callfire' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevCallfireApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Calls",
					"value": "Calls",
					"description": ""
				},
				{
					"name": "Campaigns",
					"value": "Campaigns",
					"description": ""
				},
				{
					"name": "Contacts",
					"value": "Contacts",
					"description": ""
				},
				{
					"name": "Keywords",
					"value": "Keywords",
					"description": ""
				},
				{
					"name": "Me",
					"value": "Me",
					"description": ""
				},
				{
					"name": "Media",
					"value": "Media",
					"description": ""
				},
				{
					"name": "Numbers",
					"value": "Numbers",
					"description": ""
				},
				{
					"name": "Orders",
					"value": "Orders",
					"description": ""
				},
				{
					"name": "Reports",
					"value": "Reports",
					"description": ""
				},
				{
					"name": "Texts",
					"value": "Texts",
					"description": ""
				},
				{
					"name": "Webhooks",
					"value": "Webhooks",
					"description": ""
				}
			],
			"default": ""
		},
		...callsDescription,
		...campaignsDescription,
		...contactsDescription,
		...keywordsDescription,
		...meDescription,
		...mediaDescription,
		...numbersDescription,
		...ordersDescription,
		...reportsDescription,
		...textsDescription,
		...webhooksDescription
                ],
        };
}
