namespace relationshipdemo.db;

entity Header {
    key ID          : UUID;
    description     : String;

    item_details    : Composition of many Items
                      on item_details.header = $self;
}

entity Items {
    key ID          : UUID;
    header          : Association to Header;

    product         : String;
    quantity        : Integer;
}