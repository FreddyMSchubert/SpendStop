import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
	@Get()
	hello() {
		return { message: 'Hello World' };
	}

	@Get('/joke')
	async joke(): Promise<{ joke: string }> {
		const response = await fetch('https://v2.jokeapi.dev/joke/Pun?type=single');

		if (!response.ok) {
			throw new Error('Joke API request failed');
		}

		const data: unknown = await response.json();

		if (
			typeof data !== 'object' ||
			data === null ||
			!('joke' in data) ||
			typeof data.joke !== 'string'
		) {
			throw new Error('Invalid joke API response');
		}

		return { joke: data.joke };
	}
}
