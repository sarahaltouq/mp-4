import { NextResponse } from "next/server";

const API_KEY = process.env.API_KEY;

export async function GET(req: Request): Promise<NextResponse> {
    const url = new URL(req.url); //got this online and it just turns the url into smth i can easily read and reference later
    const location = url.searchParams.get("city"); //gets the city value from the url that we got

    if (!location) {
        return NextResponse.json({ error: "City not provided" }, { status: 400 });
    }

    const apilink =
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/` +
        `${encodeURIComponent(location)}/today?unitGroup=us&include=days,current&key=${API_KEY}&contentType=json`;

    const response = await fetch(apilink);

    if (response.status !== 200) {
        return NextResponse.json({ error: "Cpuldn't fetch weather" }, { status: 500 });
    }

    const result = await response.json();

    return NextResponse.json(result);
}