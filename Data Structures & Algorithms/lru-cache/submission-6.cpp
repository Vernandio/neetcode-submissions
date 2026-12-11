class LRUCache {
public:
    unordered_map<int, int> temp;
    list<int> q;
    int max = 0;

    LRUCache(int capacity) {
        max = capacity;
    }
    
    int get(int key) {
        if (temp.find(key) == temp.end())
            return -1;

        q.remove(key);
        q.push_back(key);

        return temp[key];  
    }
    
    void put(int key, int value) {
        if (temp.find(key) != temp.end()) {
            q.remove(key);
        }
        else if (temp.size() == max) {
            int lru = q.front();
            q.pop_front();
            temp.erase(lru);
        }

        temp[key] = value;
        q.push_back(key);
    }
};
