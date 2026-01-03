
export interface BasketInterface{
   courseCode:string;
   courseTitle:number;
    l:string;
    t:string;
    p:string;
   specializtionName?: string

}

export interface CreditGraphInterface{
    term:string;
    sem:string;
    termStatus:string;
    creditWithoutRounding:string;
    credit:number 
}

export interface NatureGraphInterface{
    srNo:number;
    name:string;
    natureName:string;
    count:number;
    total:number 
}

export interface SchemeInterface{
    registerationNumber:string;
    batchYear:number; 
    officialCode:string;
    name:string;
    term:string;
    pTerm:string;
    stubCode:string;
    courseCode_Basket:string;
    courseTitle:string;
    courseType:string;
    l:string;
    t:string;
    p:string;
    credit:string;
    isBasket:boolean;
}