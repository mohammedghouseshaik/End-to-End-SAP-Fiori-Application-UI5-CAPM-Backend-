namespace sodemo.db;

entity Books {
  key ID    : UUID;
  title     : String(100);
  author    : String(100);
  stock     : Integer;
  price     : Decimal(9,2);
}