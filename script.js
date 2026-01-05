function vowels(str){
    str=str.toUpperCase();
    let arr=['A','E','I','O','U']
    let count=0;
    for(const char of str){
      if(char =="A" || char =="E" || char =="I" || char =="O" || char =="U")
        count++;
    }
    return count;
}