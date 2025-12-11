import { ChangeDetectorRef, Component, NgZone } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Item, ItemService } from '../item-service';
import { Navbar } from '../../pages/navbar/navbar';

@Component({
  selector: 'app-show',
  imports: [RouterModule,Navbar],
  templateUrl: './show.html',
  styleUrl: './show.css',
})
export class Show {

  id = '';
  name = '';
 stock = 0;
  error = '';

  constructor(
    private ItemService:ItemService,
    private route:ActivatedRoute,
    private cd: ChangeDetectorRef,
    private ngZone: NgZone,
  ){}

    ngOnInit(): void {
  this.id = this.route.snapshot.params['itemId'];

  this.ItemService.findItems(this.id).subscribe((item: Item) => {

    // ทำให้ Angular รับรู้การเปลี่ยนแปลง
    this.ngZone.run(() => {
      this.name = item.name;
      this.stock = item.stock;

      // บังคับให้ตรวจ UI อีกครั้ง
      this.cd.detectChanges();
      });
    });
   }

}
