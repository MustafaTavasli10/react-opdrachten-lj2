import { useState } from "react";
import Book from "./Book";
import BookCounter from "./BookCounter";
import data from '../../data.js';

const BookList = () => {
    const [books, setBooks] = useState(data);

    return (
        <section className="booklist">
            <BookCounter aantal={books.length}/>
            {books.map((book) => (
                <Book
                key={book.id}
                title={book.title}
                author={book.author}
                img={book.img}
                />
            ))}
        </section>
    );
};
 
export default BookList;