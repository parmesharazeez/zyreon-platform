'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import WorkshopRoadmap from '@/components/workshop/WorkshopRoadmap';
import LessonContent from '@/components/workshop/LessonContent';
import AITutor from '@/components/workshop/AITutor';
import { WORKSHOPS } from '@/data/zyreon';

export default function WorkshopPage() {
  const params = useParams();
  const slug = params.slug as string;
  const workshop = WORKSHOPS.find((w) => w.slug === slug) || WORKSHOPS[0];
  const [currentLessonId, setCurrentLessonId] = useState(workshop.lessons[0].id);

  const currentLesson =
    workshop.lessons.find((lesson) => lesson.id === currentLessonId) || workshop.lessons[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_340px] min-h-[calc(100vh-68px)] bg-[var(--paper)] text-[var(--ink)]">
      <WorkshopRoadmap
        workshopTitle={workshop.title}
        lessons={workshop.lessons}
        currentLessonId={currentLesson.id}
        onLessonSelect={setCurrentLessonId}
      />

      <LessonContent
        key={currentLesson.id}
        title={currentLesson.title}
        content={currentLesson.content}
        mission={currentLesson.mission}
      />

      <AITutor
        lessonContext={`Workshop: ${workshop.title}\nLesson: ${currentLesson.title}\nContent: ${currentLesson.content}`}
        userName="Learner"
      />
    </div>
  );
}
