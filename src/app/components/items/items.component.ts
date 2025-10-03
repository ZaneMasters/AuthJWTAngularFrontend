import { Component, OnInit } from '@angular/core';
import { ItemService } from '../../services/item.service';
import { Router } from '@angular/router';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-items',
  templateUrl: './items.component.html'
})
export class ItemsComponent implements OnInit {
  items: any[] = [];
  newItem = { title: '', description: '' };
  editingItem: any = null;

  constructor(
    private itemService: ItemService,
    private usuarioService: UsuarioService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadItems();
  }

  loadItems() {
    this.itemService.getItems().subscribe({
      next: (data) => (this.items = data),
      error: (err) => console.error(err)
    });
  }

  addItem() {
    this.itemService.createItem(this.newItem).subscribe({
      next: () => {
        this.newItem = { title: '', description: '' };
        this.loadItems();
      }
    });
  }

  startEdit(item: any) {
    this.editingItem = { ...item };
  }

  saveEdit() {
    this.itemService.updateItem(this.editingItem.id, this.editingItem).subscribe({
      next: () => {
        this.editingItem = null;
        this.loadItems();
      }
    });
  }

  deleteItem(id: number) {
    this.itemService.deleteItem(id).subscribe(() => this.loadItems());
  }

  logout() {
    this.usuarioService.logout();
    this.router.navigate(['/login']);
  }
}
