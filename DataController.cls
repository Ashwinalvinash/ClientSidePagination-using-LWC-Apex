public with sharing class DataController {
   @AuraEnabled(cacheable = true)
   public static List<Contact> getContact(){
  
        return [Select id, Name from Contact] ;
        
   }
}