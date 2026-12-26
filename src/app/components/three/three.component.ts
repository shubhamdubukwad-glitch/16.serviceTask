import { Component, OnInit } from '@angular/core';
import { Ipost } from '../models/postinter.';
import { postService } from '../services/post.service';

@Component({
  selector: 'app-three',
  templateUrl: './three.component.html',
  styleUrls: ['./three.component.scss']
})
export class ThreeComponent implements OnInit {

  constructor(
     private __servicedata:postService
  ) { }

  postArr:Array<Ipost>=[]
  // private __servicedata:postService=new postService()

  ngOnInit(): void {
    this.postArr=this.__servicedata.postArr
  }

  ondeletePost(id:number){
   this.__servicedata.onRemovePost(id)
  }
}
