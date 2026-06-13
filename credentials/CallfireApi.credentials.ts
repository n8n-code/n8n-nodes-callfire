import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class CallfireApi implements ICredentialType {
        name = 'N8nDevCallfireApi';

        displayName = 'Callfire API';

        icon: Icon = { light: 'file:../nodes/Callfire/callfire.png', dark: 'file:../nodes/Callfire/callfire.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://api.callfire.com/v2',
                        required: true,
                        placeholder: 'https://api.callfire.com/v2',
                        description: 'The base URL of your Callfire API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
