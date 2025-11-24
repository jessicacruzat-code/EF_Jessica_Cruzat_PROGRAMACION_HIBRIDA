/*export interface Aviso {
  id?: number; 
  titulo: string;
  descripcion: string;
  fecha: string;   
  imagen?: string;    
}*/
export class Aviso {

  constructor(
    public id: number,            
    public titulo: string,       
    public descripcion: string,  
    public fecha: string,        
    public imagen: string         
  ) {}

}