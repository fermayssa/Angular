export class Organizer {
  id: number;
  name: string;
  email: string;
  picture: string;
  university: string;
}

// Liste partagée (utilisée par OrganizerList et par les conférences)
export const ORGANIZERS: Organizer[] = [
  { id: 1, name: 'Ali Ben Salah',  email: 'ali@esprit.tn',    picture: '/images/organizers/o1.jpg', university: 'ESPRIT' },
  { id: 2, name: 'Sara Trabelsi',  email: 'sara@enit.tn',     picture: '/images/organizers/o2.jpg', university: 'ENIT' },
  { id: 3, name: 'Omar Khelifi',   email: 'omar@insat.tn',    picture: '/images/organizers/o3.jpg', university: 'INSAT' },
  { id: 4, name: 'Mariem Jlassi',  email: 'mariem@isi.tn',    picture: '/images/organizers/o4.jpg', university: 'ISI' },
];