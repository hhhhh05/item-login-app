import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ItemService } from '../item-service';

@Component({
  selector: 'app-create',
  imports: [RouterModule,FormsModule],
  templateUrl: './create.html',
  styleUrl: './create.css',
})
export class Create {

  name = '';  // แทน title
  stock = 0;  // แทน body
  error = '';

 constructor(private ItemService: ItemService, private router: Router) {}

  submit() {
    const input = {
      name: this.name,
      stock: this.stock,
      id:1
    };

    this.ItemService.CreateItem(input).subscribe({
      next: () => {
        alert('บันทึกข้อมูลสำเร็จ');
        this.router.navigate(['/items']);
      },
      error: (err) => {
        console.error(err);
        this.error = 'เกิดข้อผิดพลาดในการบันทึกข้อมูล';
      }
    });
  }

}
