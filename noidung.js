// Thêm chủ đề: chép một khối { ... } trong mảng rồi sửa. Mỗi test là ["dữ liệu nhập", "kết quả đúng"], \n là xuống dòng.
window.NOIDUNG = [
{
 "id": "coban",
 "ten": "Cơ bản",
 "lyThuyet": [
  {
   "tieuDe": "Biến và phép gán",
   "text": "Biến là tên dùng để lưu giá trị. Lệnh gán = đưa giá trị bên phải vào biến bên trái.",
   "cuPhap": "<tên biến> = <biểu thức>",
   "code": "x = 5\nx = x + 2\nprint(x)",
   "kq": "7",
   "luuY": "Tên biến không bắt đầu bằng chữ số, phân biệt chữ hoa và chữ thường."
  },
  {
   "tieuDe": "Kiểu dữ liệu",
   "text": "Các kiểu cơ bản: int (số nguyên), float (số thực), str (xâu kí tự), bool (True hoặc False).",
   "code": "a = 7\nb = 2.5\nten = \"An\"\nprint(a + b)\nprint(ten)\nprint(a > b)",
   "kq": "9.5\nAn\nTrue",
   "luuY": "True và False viết hoa chữ đầu."
  },
  {
   "tieuDe": "Phép toán",
   "text": "+ - * là cộng, trừ, nhân. / chia ra số thực, // chia lấy phần nguyên, % lấy phần dư, ** là lũy thừa.",
   "code": "print(17 / 2)\nprint(17 // 2)\nprint(17 % 2)\nprint(2 ** 5)",
   "kq": "8.5\n8\n1\n32"
  },
  {
   "tieuDe": "Nhập và xuất",
   "text": "print() in ra màn hình. input() đọc một dòng và luôn trả về xâu, muốn tính toán phải ép kiểu bằng int() hoặc float().",
   "cuPhap": "x = input(\"Lời nhắc\")\nn = int(input())",
   "code": "nam = int(\"2010\")\nprint(\"Tuổi:\", 2026 - nam)",
   "kq": "Tuổi: 16",
   "luuY": "\"2\" + \"3\" là \"23\", không phải 5."
  }
 ],
 "baiTap": [
  {
   "id": "cb1",
   "ten": "Tổng hai số",
   "de": "Nhập hai số nguyên a, b. Chỉ in tổng.",
   "tests": [
    [
     "3\n4",
     "7"
    ],
    [
     "-5\n5",
     "0"
    ]
   ]
  },
  {
   "id": "cb2",
   "ten": "Chia nguyên và dư",
   "de": "Nhập a, b (b khác 0). In phần nguyên rồi phần dư của a chia b, mỗi số một dòng.",
   "tests": [
    [
     "17\n5",
     "3\n2"
    ],
    [
     "4\n9",
     "0\n4"
    ]
   ]
  },
  {
   "id": "cb3",
   "ten": "Đổi phút",
   "de": "Nhập số phút m. In số giờ và số phút còn lại trên cùng một dòng.",
   "tests": [
    [
     "135",
     "2 15"
    ],
    [
     "59",
     "0 59"
    ]
   ]
  }
 ]
},
{
 "id": "if",
 "ten": "Câu lệnh If",
 "lyThuyet": [
  {
   "tieuDe": "Câu lệnh if",
   "text": "Khối lệnh chỉ được thực hiện khi điều kiện đúng.",
   "cuPhap": "if <điều kiện>:\n    <khối lệnh>",
   "code": "x = 8\nif x > 5:\n    print(\"Lớn hơn 5\")",
   "kq": "Lớn hơn 5",
   "luuY": "So sánh bằng dùng ==, còn = là phép gán."
  },
  {
   "tieuDe": "if - else",
   "text": "Điều kiện đúng thì làm khối thứ nhất, sai thì làm khối sau else.",
   "cuPhap": "if <điều kiện>:\n    <khối 1>\nelse:\n    <khối 2>",
   "code": "x = 7\nif x % 2 == 0:\n    print(\"Chẵn\")\nelse:\n    print(\"Lẻ\")",
   "kq": "Lẻ"
  },
  {
   "tieuDe": "if - elif - else",
   "text": "Dùng khi có nhiều hơn hai trường hợp. Điều kiện được xét từ trên xuống, gặp điều kiện đúng đầu tiên thì dừng.",
   "code": "d = 7\nif d >= 8:\n    print(\"Giỏi\")\nelif d >= 6.5:\n    print(\"Khá\")\nelse:\n    print(\"Cần cố gắng\")",
   "kq": "Khá"
  },
  {
   "tieuDe": "Toán tử logic",
   "text": "and đúng khi cả hai đúng, or đúng khi ít nhất một đúng, not đảo giá trị.",
   "code": "x = 12\nprint(x > 0 and x % 2 == 0)\nprint(x < 0 or x > 10)\nprint(not x == 12)",
   "kq": "True\nTrue\nFalse"
  }
 ],
 "baiTap": [
  {
   "id": "if1",
   "ten": "Chẵn lẻ",
   "de": "Nhập số nguyên n. In CHAN nếu n chẵn, ngược lại in LE.",
   "tests": [
    [
     "4",
     "CHAN"
    ],
    [
     "7",
     "LE"
    ],
    [
     "0",
     "CHAN"
    ]
   ]
  },
  {
   "id": "if2",
   "ten": "Số lớn nhất",
   "de": "Nhập ba số nguyên. Chỉ in số lớn nhất.",
   "tests": [
    [
     "1\n5\n3",
     "5"
    ],
    [
     "-1\n-5\n-3",
     "-1"
    ],
    [
     "9\n2\n9",
     "9"
    ]
   ]
  },
  {
   "id": "if3",
   "ten": "Năm nhuận",
   "de": "Nhập năm n. In YES nếu là năm nhuận, ngược lại in NO. Năm nhuận chia hết cho 400, hoặc chia hết cho 4 mà không chia hết cho 100.",
   "tests": [
    [
     "2024",
     "YES"
    ],
    [
     "1900",
     "NO"
    ],
    [
     "2000",
     "YES"
    ],
    [
     "2026",
     "NO"
    ]
   ]
  }
 ]
},
{
  id: "lap", ten: "Vòng lặp For / While",
  lyThuyet: [
    { tieuDe: "Vòng lặp là gì?", text: "Vòng lặp là cấu trúc cho phép thực hiện một nhóm lệnh nhiều lần mà không phải viết lại. Mỗi lần thực hiện gọi là một lần lặp. Python có hai loại: for (biết trước số lần lặp) và while (lặp khi điều kiện còn đúng).",
      code: "for i in range(3):\n    print(\"Xin chào\")", kq: "Xin chào\nXin chào\nXin chào" },
    { tieuDe: "Hàm range()", text: "range() tạo ra một dãy số nguyên. Dãy bắt đầu từ start, mỗi lần tăng step và dừng trước stop.",
      cuPhap: "range(stop)\nrange(start, stop)\nrange(start, stop, step)", code: "for i in range(1, 10, 2):\n    print(i)", kq: "1\n3\n5\n7\n9",
      luuY: "Giá trị stop không nằm trong dãy. Không ghi start thì bắt đầu từ 0, không ghi step thì bước là 1." },
    { tieuDe: "Vòng lặp for", text: "for lần lượt gán từng giá trị của dãy cho biến chạy rồi thực hiện khối lệnh bên trong.",
      cuPhap: "for <biến> in <dãy>:\n    <khối lệnh>", code: "tong = 0\nfor i in range(1, 101):\n    tong = tong + i\nprint(tong)", kq: "5050",
      luuY: "Cuối dòng for phải có dấu hai chấm. Khối lệnh bên trong phải thụt vào đầu dòng." },
    { tieuDe: "Duyệt xâu bằng for", text: "Dãy trong for có thể là một xâu kí tự. Khi đó biến chạy nhận lần lượt từng kí tự.",
      code: "for c in \"Tin\":\n    print(c)", kq: "T\ni\nn" },
    { tieuDe: "Vòng lặp while", text: "while kiểm tra điều kiện trước mỗi lần lặp. Điều kiện đúng thì thực hiện khối lệnh, sai thì kết thúc.",
      cuPhap: "while <điều kiện>:\n    <khối lệnh>", code: "i = 1\nwhile i <= 5:\n    print(i)\n    i = i + 1", kq: "1\n2\n3\n4\n5",
      luuY: "Trong khối lệnh phải làm điều kiện thay đổi (ở đây là i = i + 1), nếu không sẽ lặp vô tận." },
    { tieuDe: "break và continue", text: "break thoát hẳn khỏi vòng lặp. continue bỏ qua phần còn lại của lần lặp hiện tại và sang lần kế tiếp.",
      code: "for i in range(10):\n    if i == 2:\n        continue\n    if i == 5:\n        break\n    print(i)", kq: "0\n1\n3\n4" },
    { tieuDe: "Vòng lặp lồng nhau", text: "Có thể đặt một vòng lặp bên trong vòng lặp khác. Với mỗi lần lặp ngoài, vòng lặp trong chạy trọn từ đầu đến cuối.",
      code: "for i in range(1, 3):\n    for j in range(1, 4):\n        print(i, j)", kq: "1 1\n1 2\n1 3\n2 1\n2 2\n2 3" }
  ],
  baiTap: [
    { id: "lap1", ten: "In dãy số", de: "Nhập n. In các số từ 1 đến n, mỗi số một dòng.", tests: [["5", "1\n2\n3\n4\n5"], ["1", "1"]] },
    { id: "lap2", ten: "Tổng 1 đến n", de: "Nhập n. Chỉ in tổng 1 + 2 + ... + n.", tests: [["10", "55"], ["1", "1"], ["100", "5050"]] },
    { id: "lap3", ten: "Đếm bội của 5", de: "Nhập n. Chỉ in số lượng số chia hết cho 5 từ 1 đến n.", tests: [["100", "20"], ["4", "0"], ["27", "5"]] },
    { id: "lap4", ten: "Tổng số chẵn", de: "Nhập a rồi b (a ≤ b). Chỉ in tổng các số chẵn từ a đến b.", tests: [["1\n10", "30"], ["2\n2", "2"], ["7\n7", "0"]] },
    { id: "lap5", ten: "Đếm ước số", de: "Nhập số nguyên dương x. Chỉ in số lượng ước của x.", tests: [["5", "2"], ["12", "6"], ["1", "1"]] }
  ]
},
{
 "id": "list",
 "ten": "Danh sách (List)",
 "lyThuyet": [
  {
   "tieuDe": "Khởi tạo và truy cập",
   "text": "List là dãy các phần tử có thứ tự, thay đổi được. Chỉ số bắt đầu từ 0.",
   "cuPhap": "a = [<pt1>, <pt2>]\na[<chỉ số>]",
   "code": "a = [5, 8, 2]\nprint(a[0])\nprint(len(a))\na[1] = 10\nprint(a)",
   "kq": "5\n3\n[5, 10, 2]",
   "luuY": "Chỉ số lớn nhất là len(a) - 1."
  },
  {
   "tieuDe": "Duyệt danh sách",
   "text": "Dùng for để xét lần lượt từng phần tử.",
   "code": "a = [3, 6, 9]\ntong = 0\nfor x in a:\n    tong = tong + x\nprint(tong)",
   "kq": "18"
  },
  {
   "tieuDe": "Thêm và xóa",
   "text": "append() thêm vào cuối, insert() chèn vào vị trí, remove() xóa giá trị gặp đầu tiên.",
   "code": "a = [1, 2, 3]\na.append(4)\na.insert(0, 9)\na.remove(2)\nprint(a)",
   "kq": "[9, 1, 3, 4]"
  },
  {
   "tieuDe": "Sắp xếp và thống kê",
   "text": "sort() sắp tăng dần, reverse() đảo ngược. sum(), min(), max() tính tổng, nhỏ nhất, lớn nhất.",
   "code": "a = [4, 1, 3]\na.sort()\nprint(a)\nprint(sum(a))\nprint(max(a))",
   "kq": "[1, 3, 4]\n8\n4"
  }
 ],
 "baiTap": [
  {
   "id": "ls1",
   "ten": "Tổng dãy",
   "de": "Nhập một dãy số nguyên trên một dòng. Chỉ in tổng.",
   "tests": [
    [
     "1 2 3",
     "6"
    ],
    [
     "-4 4 7",
     "7"
    ]
   ]
  },
  {
   "id": "ls2",
   "ten": "Đếm số dương",
   "de": "Nhập dãy số nguyên trên một dòng. In số phần tử dương.",
   "tests": [
    [
     "1 -2 0 5",
     "2"
    ],
    [
     "-1",
     "0"
    ]
   ]
  },
  {
   "id": "ls3",
   "ten": "Sắp xếp",
   "de": "Nhập dãy số nguyên trên một dòng. In danh sách đã sắp tăng dần, dạng [1, 2, 3].",
   "tests": [
    [
     "3 1 2",
     "[1, 2, 3]"
    ],
    [
     "5 -1 5",
     "[-1, 5, 5]"
    ]
   ]
  }
 ]
},
{
 "id": "str",
 "ten": "Xâu kí tự (String)",
 "lyThuyet": [
  {
   "tieuDe": "Xâu và chỉ số",
   "text": "Xâu là dãy kí tự. Truy cập kí tự bằng chỉ số từ 0, không sửa trực tiếp được.",
   "cuPhap": "s[<chỉ số>]\ns[<đầu> : <cuối>]",
   "code": "s = \"Python\"\nprint(len(s))\nprint(s[0])\nprint(s[0:3])",
   "kq": "6\nP\nPyt",
   "luuY": "Cắt xâu không lấy kí tự ở vị trí cuối."
  },
  {
   "tieuDe": "Ghép và kiểm tra",
   "text": "+ để ghép xâu, in để kiểm tra một xâu có nằm trong xâu khác.",
   "code": "s = \"Tin \" + \"học\"\nprint(s)\nprint(\"học\" in s)",
   "kq": "Tin học\nTrue"
  },
  {
   "tieuDe": "Phương thức thường dùng",
   "text": "upper(), lower() đổi chữ hoa, thường. find() trả về vị trí đầu tiên (không thấy là -1). count() đếm, replace() thay thế.",
   "code": "s = \"hoc python\"\nprint(s.upper())\nprint(s.find(\"python\"))\nprint(s.count(\"o\"))\nprint(s.replace(\"hoc\", \"day\"))",
   "kq": "HOC PYTHON\n4\n2\nday python"
  },
  {
   "tieuDe": "Tách và nối",
   "text": "split() tách xâu thành danh sách các từ, join() nối danh sách thành xâu.",
   "code": "s = \"mot hai ba\"\na = s.split()\nprint(a)\nprint(\"-\".join(a))",
   "kq": "['mot', 'hai', 'ba']\nmot-hai-ba"
  }
 ],
 "baiTap": [
  {
   "id": "st1",
   "ten": "Viết hoa",
   "de": "Nhập một xâu. In xâu đó bằng chữ hoa.",
   "tests": [
    [
     "tin hoc",
     "TIN HOC"
    ],
    [
     "Lop 10A",
     "LOP 10A"
    ]
   ]
  },
  {
   "id": "st2",
   "ten": "Đếm từ",
   "de": "Nhập một câu. In số từ.",
   "tests": [
    [
     "hoc lap trinh python",
     "4"
    ],
    [
     "  xin   chao ",
     "2"
    ]
   ]
  },
  {
   "id": "st3",
   "ten": "Xâu đối xứng",
   "de": "Nhập xâu s. In YES nếu đọc xuôi, ngược giống nhau, ngược lại in NO.",
   "tests": [
    [
     "level",
     "YES"
    ],
    [
     "abca",
     "NO"
    ],
    [
     "a",
     "YES"
    ]
   ]
  }
 ]
},
{
 "id": "ham",
 "ten": "Hàm (Function)",
 "lyThuyet": [
  {
   "tieuDe": "Định nghĩa và gọi hàm",
   "text": "Hàm là một khối lệnh có tên, viết một lần, dùng nhiều lần.",
   "cuPhap": "def <tên hàm>(<tham số>):\n    <khối lệnh>",
   "code": "def chao():\n    print(\"Xin chào\")\nchao()\nchao()",
   "kq": "Xin chào\nXin chào",
   "luuY": "Phải định nghĩa hàm trước khi gọi."
  },
  {
   "tieuDe": "Tham số",
   "text": "Tham số nhận giá trị được truyền vào khi gọi hàm.",
   "code": "def chao(ten):\n    print(\"Chào\", ten)\nchao(\"An\")\nchao(\"Bình\")",
   "kq": "Chào An\nChào Bình"
  },
  {
   "tieuDe": "Trả về giá trị",
   "text": "return kết thúc hàm và trả kết quả về nơi gọi.",
   "cuPhap": "return <biểu thức>",
   "code": "def tong(a, b):\n    return a + b\nx = tong(3, 4)\nprint(x * 2)",
   "kq": "14"
  },
  {
   "tieuDe": "Biến cục bộ",
   "text": "Biến tạo bên trong hàm chỉ dùng được trong hàm đó.",
   "code": "x = 1\ndef thu():\n    x = 100\n    print(x)\nthu()\nprint(x)",
   "kq": "100\n1"
  }
 ],
 "baiTap": [
  {
   "id": "h1",
   "ten": "Bình phương",
   "de": "Viết hàm tính bình phương. Nhập n, in n bình phương.",
   "tests": [
    [
     "5",
     "25"
    ],
    [
     "-3",
     "9"
    ]
   ]
  },
  {
   "id": "h2",
   "ten": "Kiểm tra nguyên tố",
   "de": "Viết hàm kiểm tra số nguyên tố. Nhập n, in YES hoặc NO.",
   "tests": [
    [
     "7",
     "YES"
    ],
    [
     "1",
     "NO"
    ],
    [
     "9",
     "NO"
    ],
    [
     "2",
     "YES"
    ]
   ]
  },
  {
   "id": "h3",
   "ten": "Ước chung lớn nhất",
   "de": "Nhập a, b nguyên dương. Dùng hàm để in ước chung lớn nhất.",
   "tests": [
    [
     "12\n18",
     "6"
    ],
    [
     "7\n5",
     "1"
    ]
   ]
  }
 ]
}
];
