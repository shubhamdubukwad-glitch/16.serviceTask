import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { postService } from '../services/post.service';
import { Ipost } from '../models/postinter.';
import { title } from 'process';
import { UniqueIdService } from '../services/unique-id.service';
import { threadId } from 'worker_threads';

@Component({
  selector: 'app-one',
  templateUrl: './one.component.html',
  styleUrls: ['./one.component.scss']
})
export class OneComponent implements OnInit {
  postArr: Array<Ipost> = []
  postForm!: FormGroup
  // private __servicedata: postService = new postService()
  constructor(
    private __uniquId:UniqueIdService,
    private __servicedata:postService
  ) { }

  ngOnInit(): void {
    this.postArr = this.__servicedata.fetchPost()
    this.createPostForm()
  }

  createPostForm() {
    this.postForm = new FormGroup({
      title: new FormControl(null, Validators.required),
      body: new FormControl(null, Validators.required),
      userId: new FormControl(null, Validators.required),
    })
  }


  onSubmitPost(){
      let postObj : Ipost={
      ...this.postForm.value,
      id:this.__uniquId.uniquId()
    }
    this.__servicedata.AddPost(postObj)
    this.postForm.reset()
  }
}
