import jwt from "jsonwebtoken";
import requireAuth from "../../middlewares/auth.js";
import{expect, test, describe, beforeAll, jest} from "@jest/globals"

describe("Testing Authentication requirement middleware",()=>{
    let req;
    let res;
    let next;
    beforeAll(()=>{
        res={
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
    };
    next=jest.fn();

    })
    req={
        headers:{}
    }
    
      
    test('Auth head is missing',()=>{
        requireAuth(req,res,next);
        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({message:"Login required"});
        expect(next).not.toHaveBeenCalled();
    })

      
    test('Auth token is invalid',()=>{
         req={
           headers:{
            authorization:"dharundharun"
           }
       }
        requireAuth(req,res,next);
        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({message:"Login required"});
        expect(next).not.toHaveBeenCalled();
    })


     
     test('Auth token structure is valid but token is invalid',()=>{
         req={
        headers:{
            authorization:"Bearer dharundharun"
        }
      }
        requireAuth(req,res,next);
        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({message :"Invalid or expired token "});
        expect(next).not.toHaveBeenCalled();
    })

    test('Auth token  is valid',()=>{
        let token=jwt.sign({userId:"6b122c9b73c6cc74c65e57df",role:"member"}, process.env.JWT_SECRET || "some-random-long-string", {expiresIn:"1h"});

         req={
            headers:{
                authorization:`Bearer ${token}`
            }
        }
        requireAuth(req,res,next);
        expect(next).toHaveBeenCalledTimes(1);
        
    })

})
