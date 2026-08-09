  <!-- <template>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
    <div>
    <div id="div1">
        <h1>tlias智能学习辅助系统</h1>
        <a href="./01.html" style="color: aliceblue; text-decoration: none;">退出登录</a>
    </div>
    <div id="div2">
        <form id="form1" action="/save" method="get">
            <span style="width: 850px; display: flex; justify-content: space-between;">
                <label>姓名：
                <input class="in1" type="text" name="姓名">
                </label>
                <label>性别：
                    <select class="in1" name="性别">
                    <option>
                        男
                    </option>
                    <option>
                        女
                    </option>
                    </select>
                </label>
                <label>职业：
                <input class="in1" id="label3" type="text" name="职业">
                </label>
            </span>
            <span>
            <input type="submit" value="查询">
            <input type="reset" value="清空">
            </span>
        </form>
    </div>
    <table id="table1">
        <thead>
            <tr>
            <th>姓名</th>
            <th>性别</th>
            <th>头像</th>
            <th>职位</th>
            <th>入职时间</th>
            <th>最后操作时间</th>
            <th>操作</th>
            </tr>
        </thead>
        <tbody>
            <tr>
            <td>1</td>
            <td>2</td>
            <td width="42"><img src="../jpg/001.jpg" width="41"></td>
            <td>4</td>
            <td>5</td>
            <td>6</td>
            <td>
                <button id="button4">编辑</button>
                <button id="button4">删除</button>
            </td>
            </tr>
            <tr>
            <td>1</td>
            <td>2</td>
            <td width="42"><img src="../jpg/001.jpg" width="41"></td>
            <td>4</td>
            <td>5</td>
            <td>6</td>
            <td>
                <button id="button4">编辑</button>
                <button id="button4">删除</button>
            </td>
            </tr><tr>
            <td>1</td>
            <td>2</td>
            <td width="42"><img src="../jpg/001.jpg" width="41"></td>
            <td>4</td>
            <td>5</td>
            <td>6</td>
            <td>
                <button id="button4">编辑</button>
                <button id="button4">删除</button>
            </td>
            </tr>
            <tr>
            <td>1</td>
            <td>2</td>
            <td width="42"><img src="../jpg/001.jpg" width="41"></td>
            <td>4</td>
            <td>5</td>
            <td>6</td>
            <td>
                <button id="button4">编辑</button>
                <button id="button4">删除</button>
            </td>
            </tr>
            <tr>
            <td>1</td>
            <td>2</td>
            <td width="42"><img src="../jpg/001.jpg" width="41"></td>
            <td>4</td>
            <td>5</td>
            <td>6</td>
            <td>
                <button id="button4">编辑</button>
                <button id="button4">删除</button>
            </td>
            </tr><tr>
            <td>1</td>
            <td>2</td>
            <td width="42"><img src="../jpg/001.jpg" width="41"></td>
            <td>4</td>
            <td>5</td>
            <td>6</td>
            <td>
                <button id="button4">编辑</button>
                <button id="button4">删除</button>
            </td>
            </tr><tr>
            <td>1</td>
            <td>2</td>
            <td width="42"><img src="../jpg/001.jpg" width="41"></td>
            <td>4</td>
            <td>5</td>
            <td>6</td>
            <td>
                <button id="button4">编辑</button>
                <button id="button4">删除</button>
            </td>
            </tr><tr>
            <td>1</td>
            <td>2</td>
            <td width="42"><img src="../jpg/001.jpg" width="41"></td>
            <td>4</td>
            <td>5</td>
            <td>6</td>
            <td>
                <button id="button4">编辑</button>
                <button id="button4">删除</button>
            </td>
            </tr><tr>
            <td>1</td>
            <td>2</td>
            <td width="42"><img src="../jpg/001.jpg" width="41"></td>
            <td>4</td>
            <td>5</td>
            <td>6</td>
            <td>
                <button id="button4">编辑</button>
                <button id="button4">删除</button>
            </td>
            </tr><tr>
            <td>1</td>
            <td>2</td>
            <td width="42"><img src="../jpg/001.jpg" width="41"></td>
            <td>4</td>
            <td>5</td>
            <td>6</td>
            <td>
                <button id="button4">编辑</button>
                <button id="button4">删除</button>
            </td>
            </tr>
        </tbody>
    </table>
    <a id="a1">
        <button>上一页</button>
        1&nbsp;/&nbsp;0
        <button>下一页</button>
    </a>
    <footer id="h501">
    <p class="p1">
        江苏省传智有限公司
    </p>
    <p class="p1">
        版权所有dbioasdg@ahpcfcfaes&nbsp;&nbsp;2006-2024
    </p>
    </footer>
    </div>
</html>
  </template>

  <script>
  document.querySelector("tr").addEventListener("mouseenter",function () {
 this.style.backgroundColor = "#eaf";        
})
  export default {
  data(){
    return{
      msg:'sb',
      count:1
    }
  }// ← 声明"我会收到这两个东西"
  };
  </script>
<style>
  #button1{
      border: none;
      color: aliceblue;
      height: 46px;
      float: right;
      font-size: large;
      background-color: rgb(169, 169, 169);
  }
  #button2{
  color: aliceblue;
  border: none;
  margin-left: 26%;
  width: 4%;
  height: 37px;
  background-color: deepskyblue;
  }
  #button3{
  color:aliceblue;
  border: none;
  width: 4%;    
  height: 35px;
  margin-left: 1%;
  background-color: darkgray;
  }
  #button4{
      border: none;
      color: lightsalmon;
      margin-right: 5px;
      background-color: rgb(255, 255, 255);
  }
  #input1{
      margin-left: 1%;
      margin-right: 2% ;
      height: 42px;
      width: 15%;
  }
  #select1{
      margin-left: 1%;
      margin-right: 2% ;
      height: 42px;
      width: 15%;
  }
  #h301{
      margin-left: 1%;
  }
  td{
      text-align: center;
  }
  table {
  width: 100%;
  height: 550px;
  margin-top: 1%;
  border-collapse: collapse;  /* 合并边框，去掉间隙 */
  margin-bottom: 2%;    
}
th{
  background-color: aliceblue;
}
  th, td{
  height: 8%;
  padding: 5px;
  border: 1px solid black;     /* 给每个单元格加边框 */
  }
  button:active {
  transform: scale(0.97); /* 点击时微微缩小 */
}
#a1{
  margin-left: 45%;
}
#h501{
  margin-top: 5px;
  margin-bottom: 0px;
  padding-top: 1px;
  width: 100%;
  height: 152px;
  background-color: rgb(169, 169, 169);
}
.p1{
  margin-top: 25px;
  color: white;
  text-align: center;
}
#div1{
  color: aliceblue;
  background-color: rgb(169, 169, 169);
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  height: 70px;
  padding: 1px;
}
#div2{
  height: 40px;
  padding: 1px;
}
#form1{
  height: 35px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}
#body1{
  margin: 1px;
}
.in1{
  width: 170px;
  height: 22;
}
</style> -->