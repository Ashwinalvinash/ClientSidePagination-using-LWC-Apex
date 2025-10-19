import { LightningElement , api } from 'lwc';

export default class Pagination extends LightningElement {
  
    totalRecords;
    recordSize = 5 ;
    currentPage = 1;

    @api 
    get records(){
        return this.visibileRecords ;
    }
    set records(data){
        if(data){
        this.totalRecords = data;
        this.totalPage = Math.ceil(data.length/this.recordSize);
        this.updateRecords();
        }

    }
   
    previousHandler(){
        if(this.currentPage > 1){
            this.currentPage =  this.currentPage - 1;
            this.updateRecords();


        }

    }
    nextHandler(){
       if(this.currentPage < this.totalPage){
        this.currentPage =  this.currentPage + 1;
        this.updateRecords();
       }

    }

    get disabledPrivous(){
        return this.currentPage <=1 ? true : false ;

    }
    get disabledNext(){
        return this.currentPage >= this.totalPage ? true : false ;


    }

    updateRecords(){
        const start = (this.currentPage - 1)* this.recordSize;
        const end = this.recordSize * this.currentPage ;
        this.visibileRecords = this.totalRecords.slice(start,end);

        const selectEvent = new CustomEvent('update', {
            detail:{
                records : this.visibileRecords 
            }
        });
        console.log('event ' +selectEvent );
        // Fire the custom event
        this.dispatchEvent(selectEvent);
    }

    
}