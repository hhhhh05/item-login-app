import { ChangeDetectorRef, Component } from '@angular/core';
import { Navbar } from '../../pages/navbar/navbar';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Item, ItemService } from '../item-service';

@Component({
  selector: 'app-index',
  imports: [Navbar,FormsModule,RouterModule],
  templateUrl: './index.html',
  styleUrl: './index.css',
})
export class Index {

  Items: Item[] = [];

constructor(private ItemService:ItemService,private Router:Router,private cd: ChangeDetectorRef){}

  ngOnInit():void{
    this.ItemService.getItem().subscribe((data:Item[]) => {
      this.Items = data
      this.cd.detectChanges();
    });
  }

  deleteItem(id:number){
    if(confirm("แน่ใจรึ")){
        this.ItemService.deleteItem(id).subscribe(() => {
          this.ItemService.getItem().subscribe((data:Item[])=>{
            this.Items = data
          });
      });
    }
  }

}
