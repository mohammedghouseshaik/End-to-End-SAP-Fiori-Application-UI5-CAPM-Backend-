using { bookscapm.db as db } from '../db/booksdatamodel';

service LibrarySrv {

  entity BookSet as projection on db.Books;

}