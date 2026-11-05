import { Controller, Get } from "@nestjs/common";

@Controller()
export class AppController {
    @Get()
    hello() {
        return { message: "Hello World" };
    }

    @Get("/joke")
    async joke() {
        const response = await fetch(
            "https://v2.jokeapi.dev/joke/Pun?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=single",
        );
        return await response.json();
    }
}
