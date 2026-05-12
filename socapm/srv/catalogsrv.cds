using { sodemo.db.Books as mybook } from '../db/so';

service LibrarySrv {

  entity BooksSet as projection on mybook;

}