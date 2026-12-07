"""Live regression checks. Run only against temporary accounts; session files stay outside the project.
Usage: DOCTORAL_TEST_URL=... DOCTORAL_TEST_API_KEY=... DOCTORAL_STUDENT_SESSION=... DOCTORAL_COORDINATOR_SESSION=... python3 tests/doctoral_access_check.py
"""
import json,os,unittest,requests

class DoctoralAccessTests(unittest.TestCase):
 @classmethod
 def setUpClass(cls):
  cls.base=os.environ['DOCTORAL_TEST_URL']
  cls.key=os.environ['DOCTORAL_TEST_API_KEY']
  with open(os.environ['DOCTORAL_STUDENT_SESSION']) as source: cls.student=json.load(source)['session']
  with open(os.environ['DOCTORAL_COORDINATOR_SESSION']) as source: cls.coord=json.load(source)['session']
  cls.uid=cls.student['user']['id']
  cls.profile=cls.call('GET','doctoral_profiles',params={'user_id':'eq.'+cls.uid}).json()[0]
  assert cls.profile['full_name']=='Doctorand Test Lansare', 'Use only the temporary test profile'
  cls.doc=cls.call('GET','doctoral_documents',params={'doctoral_profile_id':'eq.'+cls.profile['id']}).json()[0]
 @classmethod
 def call(cls,method,table,body=None,params=None,coordinator=False):
  session=cls.coord if coordinator else cls.student
  return requests.request(method,cls.base+'/rest/v1/'+table,headers={'apikey':cls.key,'Authorization':'Bearer '+session['access_token'],'Prefer':'return=representation'},json=body,params=params,timeout=30)
 def test_student_cannot_self_approve_document(self):
  r=self.call('PATCH','doctoral_documents',{'status':'approved'}, {'id':'eq.'+self.doc['id']})
  self.assertGreaterEqual(r.status_code,400)
 def test_student_cannot_insert_approved_document(self):
  r=self.call('POST','doctoral_documents',{'doctoral_profile_id':self.profile['id'],'uploaded_by':self.uid,'title':'Invalid approval test','file_name':'bad.pdf','storage_path':self.doc['storage_path'],'status':'approved'})
  self.assertGreaterEqual(r.status_code,400)
 def test_student_cannot_change_coordinator(self):
  r=self.call('PATCH','doctoral_profiles',{'coordinator_user_id':self.uid},{'id':'eq.'+self.profile['id']})
  self.assertGreaterEqual(r.status_code,400)
 def test_forum_author_cannot_be_changed(self):
  r=self.call('POST','doctoral_forum_topics',{'author_id':self.uid,'title':'Test temporar autor','body':'Verificare autor'})
  self.assertEqual(r.status_code,201)
  topic=r.json()[0]['id']
  try:
   r=self.call('PATCH','doctoral_forum_topics',{'author_id':self.coord['user']['id']},{'id':'eq.'+topic})
   self.assertGreaterEqual(r.status_code,400)
  finally: self.call('DELETE','doctoral_forum_topics',params={'id':'eq.'+topic})
 def test_z_suspend_removes_role_and_file_access(self):
  r=self.call('PATCH','doctoral_profiles',{'status':'suspended'},{'id':'eq.'+self.profile['id']},coordinator=True)
  self.assertEqual(r.status_code,200)
  roles=self.call('GET','user_roles',params={'user_id':'eq.'+self.uid}).json()
  self.assertNotIn('doctorand',[row['role'] for row in roles])
  self.assertIn('doctorand_pending',[row['role'] for row in roles])
  documents=self.call('GET','doctoral_documents',params={'doctoral_profile_id':'eq.'+self.profile['id']})
  self.assertEqual(documents.json(),[])
  r=requests.post(self.base+'/storage/v1/object/sign/doctoral-documents/'+self.doc['storage_path'],headers={'apikey':self.key,'Authorization':'Bearer '+self.student['access_token']},json={'expiresIn':120},timeout=30)
  self.assertGreaterEqual(r.status_code,400)
 def test_private_coordinator_note_is_hidden_from_student(self):
  r=self.call('GET','doctoral_notes',params={'doctoral_profile_id':'eq.'+self.profile['id'],'visibility':'eq.management'})
  self.assertEqual(r.status_code,200); self.assertEqual(r.json(),[])
  r=self.call('GET','doctoral_notes',params={'doctoral_profile_id':'eq.'+self.profile['id'],'visibility':'eq.management'},coordinator=True)
  self.assertEqual(len(r.json()),1)
 def test_private_document_can_be_downloaded_with_signed_link(self):
  r=requests.post(self.base+'/storage/v1/object/sign/doctoral-documents/'+self.doc['storage_path'],headers={'apikey':self.key,'Authorization':'Bearer '+self.student['access_token']},json={'expiresIn':120},timeout=30)
  self.assertEqual(r.status_code,200)
  path=r.json().get('signedURL') or r.json().get('signedUrl')
  self.assertTrue(path)
  url=path if path.startswith('https://') else self.base+'/storage/v1'+path
  fetched=requests.get(url,timeout=30)
  self.assertEqual(fetched.status_code,200); self.assertTrue(fetched.content.startswith(b'%PDF'))
 def test_anonymous_cannot_download_document(self):
  r=requests.get(self.base+'/storage/v1/object/doctoral-documents/'+self.doc['storage_path'],headers={'apikey':self.key},timeout=30)
  self.assertGreaterEqual(r.status_code,400)

if __name__=='__main__': unittest.main()
