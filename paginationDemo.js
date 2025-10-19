import { LightningElement, wire } from 'lwc';
import getContactList from '@salesforce/apex/DataController.getContact' ;
export default class PaginationDemo extends LightningElement {
   
    totalContacts;
    visibileContacts;
    
    @wire(getContactList) getContactList({data,error}){
        if(data){
            this.totalContacts = data ;
            console.log(this.totalContacts);

        }
        else if (error){
            console.log('Throw error'+ error);
        }
    }

    updateContactHandler(event){
        console.log('Event imp records '+ event.detail.records);
        this.visibileContacts = [...event.detail.records];

    }
}