import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class VerdikaApi implements ICredentialType {
	name = 'verdikaApi';

	displayName = 'Verdika API';

	icon: Icon = {
		light: 'file:../nodes/Verdika/verdika.svg',
		dark: 'file:../nodes/Verdika/verdika.dark.svg',
	};

	documentationUrl = 'https://verdika.pro/en/api.html';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			placeholder: 'e.g. vk_...',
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

	// Lists one audit entry: it validates the key without using a verification.
	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://verdika.pro',
			url: '/v1/audit',
			qs: { limit: 1 },
		},
	};
}
