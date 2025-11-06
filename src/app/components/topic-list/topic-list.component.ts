import { Component, OnInit } from '@angular/core';
import { TopicService } from '../../services/topic.service';

@Component({
  selector: 'app-topic-list',
  templateUrl: './topic-list.component.html',
  styleUrls: ['./topic-list.component.css']
})
export class TopicListComponent implements OnInit {

  topics: any[] = [];
  loading = true;

  constructor(private topicService: TopicService) {}

  ngOnInit() {
    this.loadTopics();
  }

  loadTopics() {
    this.topicService.getTopics().subscribe({
      next: (res: any) => {
        console.log("API Response =>", res);
        this.topics = res;
        this.loading = false;
      },
      error: (err) => {
        console.error("API Error =>", err);
        this.loading = false;
      }
    });
  }
}
