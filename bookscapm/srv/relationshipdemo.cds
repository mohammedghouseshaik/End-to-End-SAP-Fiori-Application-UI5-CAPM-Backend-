using { relationshipdemo.db as rel } from '../db/so';

service relationshipdemo {

  entity HeaderSet as projection on rel.Header;
  entity ItemSet   as projection on rel.Items;

}