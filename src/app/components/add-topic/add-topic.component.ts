import { Component } from '@angular/core';
import { TopicService } from '../../services/topic.service';

@Component({
  selector: 'app-add-topic',
  templateUrl: './add-topic.component.html',
  styleUrls: ['./add-topic.component.css']
})
export class AddTopicComponent {

  topic = '';
  summary = '';
  remarks = '';

  isSubmitting = false;

  constructor(private topicService: TopicService) { }

  addTopic() {
    if (!this.topic || !this.summary) {
      alert('Topic & Summary are required!');
      return;
    }

    const newTopic = {
      Topic: this.topic,
      Summary: this.summary,
      Remarks: this.remarks
    };

    this.isSubmitting = true;

    this.topicService.addTopic(newTopic).subscribe(() => {
      alert('✅ Topic added successfully!');
      this.isSubmitting = false;
      this.clearForm();
    }, error => {
      alert('❌ Failed to add topic');
      console.error(error);
      this.isSubmitting = false;
    });
  }

  clearForm() {
    this.topic = '';
    this.summary = '';
    this.remarks = '';
  }
}
