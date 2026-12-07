import { describe,expect,it } from 'vitest';
import { doctoralFileError, DOCTORAL_MAX_FILE_SIZE } from './doctoralDocuments';
describe('Doctoral document validation', () => {
  it('accepts a PDF at the 20 MB limit', () => {
    expect(DOCTORAL_MAX_FILE_SIZE).toBe(20971520);
    expect(doctoralFileError({name:'raport.pdf',type:'application/pdf',size:20971520})).toBeNull();
  });
  it('rejects a file larger than 20 MB', () => {
    expect(doctoralFileError({name:'raport.pdf',type:'application/pdf',size:20971521})).not.toBeNull();
  });
  it('rejects executables rather than uploading them to the private bucket', () => {
    expect(doctoralFileError({name:'raport.exe',type:'application/octet-stream',size:100})).not.toBeNull();
  });
  it.each(['raport.docx','imagine.png','imagine.jpg','imagine.jpeg'])('accepts %s', (name) => {
    expect(doctoralFileError({name,type:'',size:100})).toBeNull();
  });
});