import {test,expect} from '@playwright/test'
import { request } from 'http'
var userid;

test('Get Req',async({request})=>{
   const response = await request.get('https://reqres.in/api/users?page=2')
   console.log(await response.json())
   expect (response.status()).toBe(200)
})

test.only('Post Req',async({request})=>{
    const response=await request.post('https://reqres.in/api/users',{
        data:{
            "name":"lokii",
            "job":"tester"
        },
        headers:{
            "Accept":"Application/json"
        }
    })
    console.log(await response.json())
    expect(response.status()).toBe(401)
    var res=await response.json()
    userid=res.id

})