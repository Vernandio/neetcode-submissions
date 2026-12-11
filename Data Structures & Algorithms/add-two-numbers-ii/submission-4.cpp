/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
//99
//99

//stack
class Solution {
public:
    ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {
        stack<int> first;
        stack<int> second;

        while(l1){
            first.push(l1->val);
            l1 = l1->next;
        }
        while(l2){
            second.push(l2->val);
            l2 = l2->next;
        }

        ListNode* result = new ListNode();
        int sisa = 0;
        while(!first.empty() || !second.empty() || sisa > 0){
            int sum = sisa;
            if(!first.empty()){
                sum += first.top();
            }
            if(!second.empty()){
                sum += second.top();
            }

            sisa = 0;
            if(sum > 9){
                sisa = sum / 10;
            }

            ListNode* start = new ListNode(sum % 10, result->next);
            result->next = start;
            
            if(!first.empty()){
                first.pop();
            }
            if(!second.empty()){
                second.pop();
            }
        }   
        result = result->next;

        return result;
    }
};