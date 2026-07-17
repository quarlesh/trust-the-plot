"use client";
import { useState } from "react";
import Image from "next/image";

interface BookRecord {
  id: string;
  title: string;
  author: string;
  rating: string;
  numRatings: string;
  coverImg: string;
  blindDescription: string;
}

export default function Home() {
  const data = require("../public/goodreads_data.json");
  const records = data as BookRecord[];
  const [book, setBook] = useState<BookRecord | null>(null);

  function getRandomInt(min: number, max: number): number {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function generateBook(): void {
    const random = getRandomInt(1, 980);
    const record = records.find((item) => item.id === random.toString());
    setBook(record ?? null);
  }

  return (
    <div>
      <div className="flex flex-col items-center font-VarelaRound">
        <div className="bg-background text-darktext rounded-xl p-4 sm:w-8/10 w-9/10 flex flex-col items-center">
          <div className="font-bold text-lg">Title: {book?.title}</div>
          <div className="font-bold text-lg">
            Description: {book?.blindDescription}
          </div>
          <div className="font-bold text-lg">Rating: {book?.rating}</div>

          <div>
            {book !== null && (
              <Image
                src={book?.coverImg ?? ""}
                alt={book?.title ?? "No title or image found"}
                height={400}
                width={400}
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}                 
                loading="eager"
              />
            )}
          </div>

          <button
            className="rounded-full font-bold p-2 m-4 bg-button text-lighttext"
            onClick={generateBook}
          >
            Find My Next Read
          </button>
        </div>
      </div>
    </div>
  );
}
