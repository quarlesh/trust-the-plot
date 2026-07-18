"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import shelf from "../public/shelf.png";
import wrappedBook from "../public/wrapped_book.png";
interface BookRecord {
  id: string;
  title: string;
  author: string;
  rating: string;
  numRatings: string;
  coverImg: string;
  blindDescription: string;
  genres: string;
}

export default function Home() {
  const data = require("../public/goodreads_data.json");
  const records = data as BookRecord[];
  const [books, setBooks] = useState<(BookRecord | null)[]>([]);
  const [book, setBook] = useState<BookRecord | null>(null);
  const [bookGenres, setBookGenres] = useState<string[]>([]);
  const [isPopUpEnabled, setIsPopUpEnabled] = useState<boolean>(false);
  const [showBook, setShowBook] = useState<boolean>(false);

  useEffect(() => {
    let books: (BookRecord | null)[] = [];
    for (let i = 0; i < 15; i++) {
      const book = generateBook();
      books.push(book);
    }
    setBooks(books);
  }, []);

  function getRandomInt(min: number, max: number): number {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function generateBook(): BookRecord | null {
    const random = getRandomInt(1, 980);
    const record = records.find((item) => item.id === random.toString());
    return record ?? null;
  }

  function showPopUp(id: number): void {
    setBook(books.at(id) ?? null);
    // 1. Replace single quotes with double quotes
    const validJsonString: string | any = books
      .at(id)
      ?.genres?.replace(/'/g, '"');

    // 2. Parse into a valid string array
    if (validJsonString) {
      const genres: string[] = JSON.parse(validJsonString);
      setBookGenres(genres);
    }
    console.log(book);
    setIsPopUpEnabled(true);
  }

  return (
    <div className="bg-sky-200">
      <div className="flex flex-col justify-center items-center">
        {isPopUpEnabled ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="bg-yellow-100 p-4 rounded shadow-lg">
              <div>
                <p className="font-bold">Description: </p>
                {book?.blindDescription}
              </div>
              <div>
                <p className="font-bold">Goodreads Rating: </p>
                {book?.rating}
              </div>
              <div>
                <p className="font-bold">Genres: </p>
                {bookGenres?.join(", ")}
              </div>

              {showBook && (
                <>
                  <div>
                    <p className="font-bold">Title: </p>
                    {book?.title}
                  </div>
                  <div>
                    <p className="font-bold">Author: </p>
                    {book?.author}
                  </div>
                  <Image
                    src={book?.coverImg ?? ""}
                    alt={book?.title ?? "No title or image found"}
                    height={400}
                    width={400}
                    style={{
                      width: "100%",
                      height: "200px",
                      objectFit: "contain",
                    }}
                    loading="eager"
                  />
                </>
              )}
              <div className="flex flex-row-reverse w-full mt-20">
                <button
                  className="rounded bg-yellow-700 pr-4 pl-4 pt-1 pb-1 ml-4"
                  onClick={() => {
                    setShowBook(true);
                  }}
                >
                  Reveal Book
                </button>
                <button
                  className="rounded bg-gray-100 pr-4 pl-4 pt-1 pb-1 ml-4"
                  onClick={() => {
                    setIsPopUpEnabled(false);
                    setShowBook(false);
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        ) : null}
        <div className="flex flex-row -mb-20 z-10 ">
          <button onClick={() => showPopUp(0)}>
            <Image
              src={wrappedBook}
              alt={""}
              height={400}
              width={400}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
              loading="eager"
            />
          </button>
          <button onClick={() => showPopUp(1)}>
            <Image
              src={wrappedBook}
              alt={""}
              height={400}
              width={400}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
              loading="eager"
            />
          </button>
          <button onClick={() => showPopUp(2)}>
            <Image
              src={wrappedBook}
              alt={""}
              height={400}
              width={400}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
              loading="eager"
            />
          </button>
          <button onClick={() => showPopUp(3)}>
            <Image
              src={wrappedBook}
              alt={""}
              height={400}
              width={400}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
              loading="eager"
            />
          </button>
          <button onClick={() => showPopUp(4)}>
            <Image
              src={wrappedBook}
              alt={""}
              height={400}
              width={400}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
              loading="eager"
            />
          </button>
        </div>

        <Image
          src={shelf}
          alt={""}
          height={400}
          width={400}
          style={{ width: "75%", height: "100px", objectFit: "cover" }}
          loading="eager"
          className="z-0"
        />
        <div className="flex flex-row -mb-20 z-1">
          <button onClick={() => showPopUp(5)}>
            <Image
              src={wrappedBook}
              alt={""}
              height={400}
              width={400}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
              loading="eager"
            />
          </button>
          <button onClick={() => showPopUp(6)}>
            <Image
              src={wrappedBook}
              alt={""}
              height={400}
              width={400}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
              loading="eager"
            />
          </button>
          <button onClick={() => showPopUp(7)}>
            <Image
              src={wrappedBook}
              alt={""}
              height={400}
              width={400}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
              loading="eager"
            />
          </button>
          <button onClick={() => showPopUp(8)}>
            <Image
              src={wrappedBook}
              alt={""}
              height={400}
              width={400}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
              loading="eager"
            />
          </button>
          <button onClick={() => showPopUp(9)}>
            <Image
              src={wrappedBook}
              alt={""}
              height={400}
              width={400}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
              loading="eager"
            />
          </button>
        </div>

        <Image
          src={shelf}
          alt={""}
          height={400}
          width={400}
          style={{ width: "75%", height: "100px", objectFit: "cover" }}
          loading="eager"
          className="z-0"
        />
        <div className="flex flex-row -mb-20 z-1">
          <button onClick={() => showPopUp(10)}>
            <Image
              src={wrappedBook}
              alt={""}
              height={400}
              width={400}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
              loading="eager"
            />
          </button>
          <button onClick={() => showPopUp(11)}>
            <Image
              src={wrappedBook}
              alt={""}
              height={400}
              width={400}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
              loading="eager"
            />
          </button>
          <button onClick={() => showPopUp(12)}>
            <Image
              src={wrappedBook}
              alt={""}
              height={400}
              width={400}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
              loading="eager"
            />
          </button>
          <button onClick={() => showPopUp(13)}>
            <Image
              src={wrappedBook}
              alt={""}
              height={400}
              width={400}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
              loading="eager"
            />
          </button>
          <button onClick={() => showPopUp(14)}>
            <Image
              src={wrappedBook}
              alt={""}
              height={400}
              width={400}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
              loading="eager"
            />
          </button>
        </div>

        <Image
          src={shelf}
          alt={""}
          height={400}
          width={400}
          style={{ width: "75%", height: "100px", objectFit: "cover" }}
          loading="eager"
          className="z-0"
        />
        <div className="rounded-xl p-4 sm:w-8/10 w-9/10 flex flex-col items-center">
          {/* <div className="font-bold text-lg">Title: {book?.title}</div>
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
                style={{ width: "100%", height: "200px", objectFit: "cover" }}
                loading="eager"
              />
            )}
          </div> */}
        </div>
      </div>
    </div>
  );
}
