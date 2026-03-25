def read():
    read_file = open('urls.txt', 'r')
    write_file = open('urls.json', 'w')
    write_file.write("{\n")
    line = read_file.readline()
    i = 0
    while line:
        index = str(i)
        new_line = '\t"%s": "%s",\n' %(index, line.replace("\n", ""))
        write_file.write(new_line)
        line = read_file.readline()
        i += 1
    write_file.write("}")
    read_file.close()
    write_file.close()

if __name__ == "__main__":
    read()