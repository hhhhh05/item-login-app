import { ChangeDetectorRef, Component, NgZone } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Item, ItemService } from '../item-service';
import { Navbar } from '../../pages/navbar/navbar';

@Component({
  selector: 'app-edit',
  imports: [FormsModule,RouterModule,Navbar],
  templateUrl: './edit.html',
  styleUrl: './edit.css',
})
export class Edit {

  id ='';
  name = '';  // แทน title
  stock = 0;  // แทน body
  error = '';

 constructor(
  private ItemService: ItemService,
  private router: Router,
  private route:ActivatedRoute,
  private cd: ChangeDetectorRef,
  private ngZone: NgZone,
) {}

 ngOnInit(): void {
  this.id = this.route.snapshot.params['itemId'];

  this.ItemService.findItems(this.id).subscribe((item: Item) => {

    this.ngZone.run(() => {
      this.name = item.name;
      this.stock = item.stock;

      // บังคับให้ Angular อัปเดต UI
      this.cd.detectChanges();
    });

  });
}

  submit() {
    const input = {
      name: this.name,
      stock: this.stock,
      id:1
    };

    this.ItemService.updateItem(this.id,input).subscribe({
      next: () => {
        alert('แก้ไขข้อมูลสำเร็จ');
        this.router.navigate(['/items']);
      },
      error: (err) => {
        console.error(err);
        this.error = 'เกิดข้อผิดพลาดในการบันทึกข้อมูล';
      }
    });
  }


}
